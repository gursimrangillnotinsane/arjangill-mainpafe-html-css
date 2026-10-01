import type { MetadataRoute } from "next";
import { listArtists, listPosts, listProducts, listShows } from "@/lib/cms";
import { locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { people } from "@/lib/vcard";

export const dynamic = "force-dynamic";

function alternates(path: string) {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = `${site.url}/${locale}${path}`;
  }
  languages["x-default"] = `${site.url}/pa${path}`;
  return { languages };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url;
  const now = new Date();
  const [products, artists, posts, shows] = await Promise.all([
    listProducts(),
    listArtists({ publishedOnly: true }),
    listPosts({ publishedOnly: true }),
    listShows({ publishedOnly: true }),
  ]);

  const entries: MetadataRoute.Sitemap = [];
  const staticPaths = [
    "",
    "/products",
    "/packages",
    "/artists",
    "/shows",
    "/contact",
    "/gallery",
    "/blog",
    "/areas",
    "/services",
    "/sound-calculator",
    "/privacy",
  ];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
        alternates: alternates(path),
      });
    }

    for (const person of people) {
      const path = `/card/${person.slug}`;
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: now,
        changeFrequency: "yearly",
        priority: 0.4,
        alternates: alternates(path),
      });
    }

    for (const product of products) {
      const path = `/product/${product.slug}`;
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(product.updatedAt.replace(" ", "T") + "Z"),
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: alternates(path),
      });
    }

    for (const artist of artists) {
      const path = `/artists/${artist.slug}`;
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(artist.updatedAt.replace(" ", "T") + "Z"),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: alternates(path),
      });
    }

    for (const show of shows) {
      const path = `/shows/${show.slug}`;
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(show.updatedAt.replace(" ", "T") + "Z"),
        changeFrequency: "yearly",
        priority: 0.6,
        alternates: alternates(path),
      });
    }

    for (const post of posts) {
      const path = `/blog/${post.slug}`;
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(post.updatedAt.replace(" ", "T") + "Z"),
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: alternates(path),
      });
    }
  }

  return entries;
}
