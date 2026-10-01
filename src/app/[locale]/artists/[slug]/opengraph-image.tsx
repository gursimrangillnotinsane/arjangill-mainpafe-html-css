import { getArtistBySlug } from "@/lib/cms";
import { getDictionary, isLocale } from "@/lib/i18n";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";
import { artistName, artistRole } from "@/lib/types";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

type Params = Promise<{ locale: string; slug: string }>;

export default async function ArtistOgImage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const safeLocale = isLocale(locale) ? locale : "en";
  const t = getDictionary(safeLocale);
  const artist = await getArtistBySlug(slug, { publishedOnly: true });

  if (!artist) {
    return renderOgCard({
      eyebrow: t.artists.eyebrow,
      title: "Arjan Gill Sounds and Light",
      subtitle: t.artists.subtitle,
    });
  }

  const name = artistName(artist, safeLocale);
  return renderOgCard({
    eyebrow: t.artists.eyebrow,
    title: name,
    subtitle: artistRole(artist, safeLocale) || t.artists.subtitle,
    badge: "Live sound by Arjan Gill",
  });
}
