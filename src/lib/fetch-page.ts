import "server-only";

import { lookup } from "node:dns/promises";
import net from "node:net";

/*
 * Fetches a public web page for the admin's "import specifications" feature.
 * Guards against server-side request forgery: only http(s) on standard ports,
 * never private, loopback or link-local addresses (checked on every redirect),
 * with a size cap and a timeout.
 */

const MAX_BYTES = 3 * 1024 * 1024;
const TIMEOUT_MS = 15_000;
const MAX_REDIRECTS = 4;

export class FetchPageError extends Error {}

function isPrivateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19)) ||
      a >= 224
    );
  }
  const lower = ip.toLowerCase();
  if (lower.startsWith("::ffff:")) return isPrivateIp(lower.slice(7));
  return (
    lower === "::" ||
    lower === "::1" ||
    lower.startsWith("fc") ||
    lower.startsWith("fd") ||
    lower.startsWith("fe8") ||
    lower.startsWith("fe9") ||
    lower.startsWith("fea") ||
    lower.startsWith("feb")
  );
}

async function assertPublicUrl(raw: string): Promise<URL> {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new FetchPageError("That is not a valid web address.");
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new FetchPageError("Only http:// and https:// links are supported.");
  }
  if (url.username || url.password) throw new FetchPageError("Links with passwords are not allowed.");
  if (url.port && url.port !== "80" && url.port !== "443") {
    throw new FetchPageError("Only standard web ports are allowed.");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const addresses = net.isIP(host)
    ? [{ address: host }]
    : await lookup(host, { all: true }).catch(() => {
        throw new FetchPageError("That website could not be found.");
      });
  if (addresses.length === 0 || addresses.some((entry) => isPrivateIp(entry.address))) {
    throw new FetchPageError("That address is not a public website.");
  }
  return url;
}

/** Returns the page HTML and its final URL. */
export async function fetchPublicPage(raw: string): Promise<{ html: string; url: string }> {
  let url = await assertPublicUrl(raw.trim());
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    for (let hop = 0; ; hop += 1) {
      const response = await fetch(url, {
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; ArjanGillSoundsBot/1.0; +https://arjangillsounds.com)",
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "en;q=1.0",
        },
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location || hop >= MAX_REDIRECTS) throw new FetchPageError("The page redirects too many times.");
        url = await assertPublicUrl(new URL(location, url).toString());
        continue;
      }
      if (!response.ok) throw new FetchPageError(`The page answered with an error (${response.status}).`);
      const type = response.headers.get("content-type") ?? "";
      if (!/html|xml|text\/plain/i.test(type)) throw new FetchPageError("That link is not a web page.");

      const reader = response.body?.getReader();
      if (!reader) throw new FetchPageError("The page was empty.");
      const chunks: Uint8Array[] = [];
      let size = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_BYTES) {
          await reader.cancel();
          break;
        }
        chunks.push(value);
      }
      return { html: Buffer.concat(chunks).toString("utf8"), url: url.toString() };
    }
  } catch (error) {
    if (error instanceof FetchPageError) throw error;
    if (controller.signal.aborted) throw new FetchPageError("The page took too long to load.");
    throw new FetchPageError("The page could not be loaded.");
  } finally {
    clearTimeout(timer);
  }
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  deg: "°",
  times: "×",
  plusmn: "±",
  micro: "µ",
  ohm: "Ω",
};

function decodeEntities(text: string) {
  return text
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name: string) => ENTITIES[name.toLowerCase()] ?? match);
}

/**
 * Reduces HTML to readable text for the model: keeps the title, meta
 * description, JSON-LD product data and table structure (as "a | b" rows),
 * drops scripts, styles and navigation noise.
 */
export function pageToText(html: string, limit = 60_000) {
  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1]?.trim() ?? "";
  const description =
    /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i.exec(html)?.[1] ??
    /<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']*)["']/i.exec(html)?.[1] ??
    "";
  const jsonLd = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim())
    .filter((block) => /product|brand|model|additionalProperty/i.test(block))
    .join("\n")
    .slice(0, 15_000);

  const body = html
    .replace(/<(script|style|noscript|svg|iframe|template)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<(header|footer|nav)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/(td|th)>/gi, " | ")
    .replace(/<\/(tr|p|div|li|h[1-6]|dt|dd|section|article|br)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ");

  const text = decodeEntities(body)
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");

  return [
    `Title: ${decodeEntities(title)}`,
    description ? `Description: ${decodeEntities(description)}` : "",
    jsonLd ? `Structured data:\n${jsonLd}` : "",
    `Page text:\n${text}`,
  ]
    .filter(Boolean)
    .join("\n\n")
    .slice(0, limit);
}
