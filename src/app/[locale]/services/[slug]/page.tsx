import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, PhoneCall } from "lucide-react";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import ListenButton from "@/components/ListenButton";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { faqSchema, graph, serviceSchema } from "@/lib/schema";
import { serviceBySlug, serviceFaq, serviceList, servicePages, serviceText } from "@/lib/services";
import { site } from "@/lib/site";

/** Hero photo per service; falls back to the services hero. */
const SERVICE_HEROES: Record<string, string> = {
  "live-sound": HERO_IMAGES.stage,
  retail: HERO_IMAGES.products,
  installation: HERO_IMAGES.services,
  "repair-service": HERO_IMAGES.calculator,
  manufacturing: HERO_IMAGES.calculator,
  rental: HERO_IMAGES.packages,
};

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = serviceBySlug(slug);
  if (!service || !isLocale(locale)) return { title: "Not found" };

  const title = serviceText(service.title, locale);
  return {
    title,
    description: serviceText(service.short, locale),
    alternates: {
      canonical: `/${locale}/services/${slug}`,
      languages: alternatesFor(`/services/${slug}`),
    },
  };
}

export default async function ServicePage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const service = serviceBySlug(slug);
  if (!service) notFound();

  const t = getDictionary(locale);
  const title = serviceText(service.title, locale);
  const short = serviceText(service.short, locale);
  const lead = serviceText(service.lead, locale);
  const includes = serviceList(service.includes, locale);
  const faq = serviceFaq(service.faq, locale);

  return (
    <article>
      <JsonLd
        data={graph(
          serviceSchema({ title, description: short }, locale),
          faqSchema(faq),
        )}
      />
      <PageHero
        locale={locale}
        t={t}
        image={SERVICE_HEROES[service.slug] ?? HERO_IMAGES.services}
        eyebrow={t.nav.services}
        title={title}
        description={lead}
        breadcrumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.services, path: "/services" },
          { name: title },
        ]}
      />
      <div className="band-white section">
      <div className="container-x">
        <Link
          href={`/${locale}/services`}
          className="inline-flex items-center gap-2 text-base font-semibold text-fg hover:text-brand-600"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
          {t.nav.services}
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_20rem]">
          <div>
            <span className="icon-tile">
              <Icon name={service.icon} className="h-7 w-7" />
            </span>

            <div className="mt-6">
              <ListenButton
                text={[title, lead, ...includes].join(". ")}
                label={t.actions.listen}
                locale={locale}
              />
            </div>

            <h2 className="mt-12 font-display text-2xl font-bold text-fg">{t.packages.includes}</h2>
            <ul className="mt-5 space-y-3">
              {includes.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-fg">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold text-fg">{t.faq.title}</h2>
            <div className="mt-5 space-y-6">
              {faq.map((item) => (
                <div key={item.q}>
                  <h3 className="font-display text-lg font-bold text-fg">{item.q}</h3>
                  <p className="mt-2 text-base leading-relaxed text-fg">{item.a}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="card p-6">
              <p className="text-sm font-semibold uppercase tracking-normal text-subtle">
                {t.calculator.priceBand}
              </p>
              <p className="mt-2 font-display text-2xl font-extrabold text-brand-600">
                {service.priceBand}
              </p>
              <a href={`tel:${site.contacts[0].phoneRaw}`} className="btn btn-primary mt-6 w-full">
                <PhoneCall className="h-5 w-5" aria-hidden />
                {t.actions.callNow}
              </a>
              <Link href={`/${locale}#order`} className="btn btn-ghost mt-3 w-full">
                {t.actions.callBack}
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-subtle">{t.calculator.disclaimer}</p>
            </div>
          </aside>
        </div>
      </div>
      </div>
    </article>
  );
}
