import "server-only";

import { site } from "@/lib/site";

export function indexNowConfigured() {
  return Boolean(process.env.INDEXNOW_KEY);
}

/**
 * Pushes URLs to IndexNow (Bing, Yandex and partners). Requires INDEXNOW_KEY and
 * a matching key file at /<key>.txt in public/.
 */
export async function submitToIndexNow(urls: string[]) {
  const key = process.env.INDEXNOW_KEY;
  if (!key || urls.length === 0) return { submitted: 0, status: 0 };

  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(site.url).host,
        key,
        keyLocation: `${site.url}/${key}.txt`,
        urlList: urls.slice(0, 10000),
      }),
    });
    return { submitted: urls.length, status: response.status };
  } catch {
    return { submitted: 0, status: 0 };
  }
}
