import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { alternatesFor, getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { areas } from "@/lib/site";

export const dynamic = "force-dynamic";

function cityName(area: (typeof areas)[number], locale: Locale) {
  if (locale === "pa") return area.pa;
  if (locale === "hi") return area.hi;
  return area.name;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: t.areas.title,
    description: t.areas.subtitle,
    alternates: {
      canonical: `/${locale}/areas`,
      languages: alternatesFor("/areas"),
    },
  };
}

export default async function AreasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale = raw;
  const t = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.areas}
        eyebrow={t.areas.eyebrow}
        title={t.areas.title}
        description={t.areas.subtitle}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: t.areas.eyebrow }]}
      />
      <div className="band-white section">
      <div className="container-x">

        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <div
              key={area.slug}
              className="card flex items-center gap-3 p-5 text-lg font-semibold text-fg"
            >
              <MapPin className="h-5 w-5 shrink-0 text-brand-600" aria-hidden />
              {cityName(area, locale)}
            </div>
          ))}
        </div>

        <div className="band-rose mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl p-8 text-center">
          <p className="text-lg leading-relaxed text-fg">{t.areas.subtitle}</p>
          <Link href={`/${locale}#order`} className="btn btn-primary mt-6">
            {t.areas.cta}
          </Link>
        </div>
      </div>
      </div>
    </>
  );
}
