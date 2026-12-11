import "server-only";

import { unstable_cache } from "next/cache";
import { T, get, run } from "@/lib/db";

/**
 * Recent posts and reels from the business Instagram account, via the
 * Instagram API with Instagram Login (graph.instagram.com).
 *
 * Setup: create a long-lived access token for the Instagram professional
 * account and set INSTAGRAM_ACCESS_TOKEN. Tokens last 60 days, so whenever the
 * feed is loaded and the stored token is over a week old, it is swapped for a
 * fresh one and kept in web_settings. The env value only has to be set once.
 * With no token the feed is empty and the section hides itself.
 */

const GRAPH = "https://graph.instagram.com";
const TOKEN_KEY = "instagram_token";
export const INSTAGRAM_TAG = "instagram";

export type InstagramPost = {
  id: string;
  caption: string;
  type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  /** Image to show: the photo, or the cover frame for reels and videos. */
  image: string;
  permalink: string;
  timestamp: string;
};

export type InstagramFeed = {
  username: string | null;
  profileUrl: string | null;
  posts: InstagramPost[];
};

const EMPTY: InstagramFeed = { username: null, profileUrl: null, posts: [] };

export function instagramConfigured() {
  return Boolean(process.env.INSTAGRAM_ACCESS_TOKEN);
}

const REFRESH_AFTER_MS = 7 * 24 * 60 * 60 * 1000;

async function storedToken(): Promise<{ value: string; updatedAt: number } | null> {
  try {
    const row = await get<{ value: string; updated_at: string }>(
      `SELECT value, updated_at FROM ${T.settings} WHERE key = ?`,
      [TOKEN_KEY],
    );
    return row?.value ? { value: row.value, updatedAt: Date.parse(row.updated_at) } : null;
  } catch {
    return null;
  }
}

async function currentToken() {
  return (await storedToken())?.value || process.env.INSTAGRAM_ACCESS_TOKEN || null;
}

/** Renews the token when it has not been renewed for a week. Never throws. */
async function tokenForRequest() {
  const stored = await storedToken();
  const fresh = stored && Date.now() - stored.updatedAt < REFRESH_AFTER_MS;
  if (fresh) return stored.value;
  try {
    return await refreshInstagramToken();
  } catch (error) {
    console.error("[instagram] token refresh failed:", error);
    return stored?.value || process.env.INSTAGRAM_ACCESS_TOKEN || null;
  }
}

type MediaResponse = {
  data?: {
    id: string;
    caption?: string;
    media_type: InstagramPost["type"];
    media_url?: string;
    thumbnail_url?: string;
    permalink: string;
    timestamp: string;
  }[];
  error?: { message: string };
};

async function readFeed(limit: number): Promise<InstagramFeed> {
  if (!instagramConfigured()) return EMPTY;
  const token = await tokenForRequest();
  if (!token) return EMPTY;

  try {
    const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
    const [profileRes, mediaRes] = await Promise.all([
      fetch(`${GRAPH}/me?fields=username&access_token=${encodeURIComponent(token)}`, {
        cache: "no-store",
      }),
      fetch(
        `${GRAPH}/me/media?fields=${fields}&limit=${limit * 2}&access_token=${encodeURIComponent(token)}`,
        { cache: "no-store" },
      ),
    ]);
    const profile = (await profileRes.json()) as { username?: string };
    const media = (await mediaRes.json()) as MediaResponse;
    if (!mediaRes.ok || media.error) {
      console.error("[instagram] media request failed:", media.error?.message ?? mediaRes.status);
      return EMPTY;
    }

    const posts = (media.data ?? [])
      .map((item) => ({
        id: item.id,
        caption: item.caption ?? "",
        type: item.media_type,
        image: item.media_type === "VIDEO" ? (item.thumbnail_url ?? "") : (item.media_url ?? ""),
        permalink: item.permalink,
        timestamp: item.timestamp,
      }))
      .filter((post) => post.image && post.permalink)
      .slice(0, limit);

    const username = profile.username ?? null;
    return {
      username,
      profileUrl: username ? `https://www.instagram.com/${username}/` : null,
      posts,
    };
  } catch (error) {
    console.error("[instagram] feed unavailable:", error);
    return EMPTY;
  }
}

/** Cached for an hour: Instagram's image links are signed and expire after a few days. */
export const getInstagramFeed = unstable_cache(readFeed, ["instagram-feed"], {
  tags: [INSTAGRAM_TAG],
  revalidate: 3600,
});

/** Swaps the token for a fresh 60-day one, stores it and returns it. */
async function refreshInstagramToken(): Promise<string> {
  const token = await currentToken();
  if (!token) throw new Error("INSTAGRAM_ACCESS_TOKEN is not set.");

  const response = await fetch(
    `${GRAPH}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`,
    { cache: "no-store" },
  );
  const body = (await response.json()) as {
    access_token?: string;
    expires_in?: number;
    error?: { message: string };
  };
  if (!response.ok || !body.access_token) {
    throw new Error(body.error?.message ?? `Refresh failed with status ${response.status}`);
  }

  await run(
    `INSERT INTO ${T.settings} (key, value, updated_at) VALUES (?, ?, now())
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`,
    [TOKEN_KEY, body.access_token],
  );
  return body.access_token;
}
