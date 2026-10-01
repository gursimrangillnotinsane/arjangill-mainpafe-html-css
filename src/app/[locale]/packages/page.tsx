import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import Packages from "@/components/sections/Packages";
import { listPackages } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { graph, offerCatalogSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: t.packages.title,
    description: t.packages.subtitle,
    alternates: {
      canonical: `/${locale}/packages`,
      languages: alternatesFor("/packages"),
    },
  };
}

export default async function PackagesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale = raw;
  const t = getDictionary(locale);
  const packages = await listPackages();

  return (
    <>
      <JsonLd data={graph(offerCatalogSchema(packages, locale))} />
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.packages}
        eyebrow={t.packages.eyebrow}
        title={t.packages.title}
        description={t.packages.subtitle}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: t.nav.bookSound }]}
      />
      <Packages packages={packages} locale={locale} t={t} headless />
    </>
  );
}
