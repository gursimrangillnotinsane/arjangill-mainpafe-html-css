import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import ArtistDirectory from "@/components/ArtistDirectory";
import JsonLd from "@/components/JsonLd";
import ArtistCta from "@/components/ArtistCta";
import { listArtists } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { graph, itemListSchema, localePath } from "@/lib/schema";
import { artistName } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: t.artists.title,
    description: t.artists.subtitle,
    alternates: {
      canonical: `/${locale}/artists`,
      languages: alternatesFor("/artists"),
    },
  };
}

export default async function ArtistsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale = raw;
  const t = getDictionary(locale);
  const artists = await listArtists({ publishedOnly: true });

  return (
    <>
      <JsonLd
        data={graph(
          itemListSchema(
            artists.map((artist) => ({
              name: artistName(artist, locale),
              url: localePath(locale, `/artists/${artist.slug}`),
            })),
            t.artists.title,
          ),
        )}
      />
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.artists}
        eyebrow={t.artists.eyebrow}
        title={t.artists.title}
        description={t.artists.subtitle}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: t.nav.artists }]}
      />
      <div className="band-white section">
        <div className="container-x">
          <ArtistDirectory artists={artists} locale={locale} t={t} />
          <ArtistCta locale={locale} t={t} />
        </div>
      </div>
    </>
  );
}
