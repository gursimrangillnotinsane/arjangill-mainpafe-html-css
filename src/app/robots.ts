import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const disallow = ["/admin", "/api"];

// AI crawlers are deliberately allowed: being cited in AI answers is a goal for
// this business. Listed explicitly so the intent survives future edits.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bingbot",
  "Bytespider",
  "Amazonbot",
];

export default function robots(): MetadataRoute.Robots {
  // Preview deployments (SITE_NOINDEX=1) keep every crawler out until launch.
  if (process.env.SITE_NOINDEX === "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      {
        userAgent: aiCrawlers,
        allow: "/",
        disallow,
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
