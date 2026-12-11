import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { INSTAGRAM_TAG, instagramConfigured, refreshInstagramToken } from "@/lib/instagram";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Daily Vercel cron (see vercel.json). Renews the Instagram token before its
 * 60 days run out and clears the cached feed. Vercel sends
 * `Authorization: Bearer $CRON_SECRET` with cron requests.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!instagramConfigured()) {
    return NextResponse.json({ ok: true, skipped: "INSTAGRAM_ACCESS_TOKEN is not set" });
  }

  try {
    const result = await refreshInstagramToken();
    revalidateTag(INSTAGRAM_TAG, { expire: 0 });
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    console.error("[instagram] token refresh failed:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Refresh failed" },
      { status: 502 },
    );
  }
}
