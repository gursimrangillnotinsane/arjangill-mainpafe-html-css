import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import SoundCalculator from "@/components/SoundCalculator";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: t.calculator.title,
    description: t.calculator.subtitle,
    alternates: {
      canonical: `/${locale}/sound-calculator`,
      languages: alternatesFor("/sound-calculator"),
    },
  };
}

export default async function SoundCalculatorPage({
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
        image={HERO_IMAGES.calculator}
        eyebrow={t.calculator.eyebrow}
        title={t.calculator.title}
        description={t.calculator.subtitle}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: t.calculator.title }]}
        actions={
          <a href="#calculator" className="btn btn-primary w-full sm:w-auto">
            {t.calculator.eyebrow}
          </a>
        }
      />
      <div id="calculator" className="band-grey section scroll-mt-16">
      <div className="container-x">

        <div className="mx-auto max-w-5xl">
          <SoundCalculator t={t} />
        </div>
      </div>
      </div>
    </>
  );
}
