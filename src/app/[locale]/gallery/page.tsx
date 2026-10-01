import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import { listGalleryCategories, listGalleryItems } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: t.nav.photos,
    description: t.hero.description,
    alternates: {
      canonical: `/${locale}/gallery`,
      languages: alternatesFor("/gallery"),
    },
  };
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale = raw;
  const t = getDictionary(locale);
  const [items, categories] = await Promise.all([listGalleryItems(), listGalleryCategories()]);

  return (
    <>
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.gallery}
        eyebrow={t.nav.photos}
        title={t.photos.title}
        description={t.photos.subtitle}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: t.nav.photos }]}
      />
      <div className="band-white section">
      <div className="container-x">

        <div>
          <GalleryGrid items={items} categories={categories} locale={locale} t={t} />
        </div>
      </div>
      </div>
    </>
  );
}
