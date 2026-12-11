import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import InstagramFeed from "@/components/sections/InstagramFeed";
import JsonLd from "@/components/JsonLd";
import ShowArchive from "@/components/ShowArchive";
import { listShows } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { graph, itemListSchema, localePath } from "@/lib/schema";
import { showTitle } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: t.shows.title,
    description: t.shows.subtitle,
    alternates: {
      canonical: `/${locale}/shows`,
      languages: alternatesFor("/shows"),
    },
  };
}

export default async function ShowsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale = raw;
  const t = getDictionary(locale);
  const shows = await listShows({ publishedOnly: true });

  return (
    <>
      <JsonLd
        data={graph(
          itemListSchema(
            shows.map((show) => ({
              name: showTitle(show, locale),
              url: localePath(locale, `/shows/${show.slug}`),
            })),
            t.shows.title,
          ),
        )}
      />
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.shows}
        eyebrow={t.shows.eyebrow}
        title={t.shows.title}
        description={t.shows.subtitle}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: t.nav.shows }]}
      />
      <div className="band-white section">
      <div className="container-x">

        <div>
          <ShowArchive shows={shows} locale={locale} t={t} />
        </div>
      </div>
      </div>
      <InstagramFeed t={t} />
    </>
  );
}
