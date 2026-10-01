import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { graph, serviceSchema } from "@/lib/schema";
import { servicePages, serviceText } from "@/lib/services";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: t.nav.services,
    description: t.services.subtitle,
    alternates: {
      canonical: `/${locale}/services`,
      languages: alternatesFor("/services"),
    },
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale = raw;
  const t = getDictionary(locale);

  return (
    <>
      <JsonLd
        data={graph(
          ...servicePages.map((service) =>
            serviceSchema(
              {
                title: serviceText(service.title, locale),
                description: serviceText(service.short, locale),
              },
              locale,
            ),
          ),
        )}
      />
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.services}
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        description={t.services.subtitle}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: t.nav.services }]}
      />
      <div className="band-grey section">
      <div className="container-x">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicePages.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 60}>
              <Link
                href={`/${locale}/services/${service.slug}`}
                className="card card-hover flex h-full flex-col p-6"
              >
                <span className="icon-tile">
                  <Icon name={service.icon} className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-fg">
                  {serviceText(service.title, locale)}
                </h2>
                <p className="mt-2 flex-1 text-base leading-relaxed text-fg">
                  {serviceText(service.short, locale)}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-base font-semibold text-brand-600">
                  {t.actions.viewDetails}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-lg text-fg">{t.booking.teaser}</p>
          <Link href={`/${locale}#order`} className="btn btn-primary mt-6">
            {t.actions.callBack}
          </Link>
        </div>
      </div>
      </div>
    </>
  );
}
