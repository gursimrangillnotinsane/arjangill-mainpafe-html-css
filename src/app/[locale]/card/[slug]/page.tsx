import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Download, Globe, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import QrCode from "@/components/QrCode";
import { alternatesFor, getDictionary, isLocale, locales } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { site } from "@/lib/site";
import { buildVCard, fullName, people, personBySlug, vcardPath } from "@/lib/vcard";

type Params = Promise<{ locale: string; slug: string }>;

// Only the known cards exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => people.map((person) => ({ locale, slug: person.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const person = personBySlug(slug);
  if (!person) return {};
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  const name = fullName(person);
  return {
    title: `${name} · ${t.team[person.roleKey]}`,
    description: `${t.card.eyebrow}: ${name}, ${site.fullName}. ${person.phone}`,
    alternates: {
      canonical: `/${locale}/card/${slug}`,
      languages: alternatesFor(`/card/${slug}`),
    },
  };
}

export default async function CardPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const person = personBySlug(slug);
  if (!person) notFound();

  const t = getDictionary(locale);
  const name = fullName(person);
  const role = t.team[person.roleKey];

  const details = [
    { icon: PhoneCall, label: person.phone, href: `tel:${person.phoneRaw}` },
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: Globe, label: site.url.replace(/^https?:\/\//, ""), href: site.url },
    { icon: MapPin, label: site.address.lines.join(" "), href: undefined },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.stage}
        eyebrow={t.card.eyebrow}
        title={name}
        description={`${role} · ${site.fullName}`}
        breadcrumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.contact, path: "/contact" },
          { name },
        ]}
        size="md"
        actions={
          <>
            <a href={vcardPath(person)} download className="btn btn-primary w-full sm:w-auto">
              <Download className="h-5 w-5" aria-hidden />
              {t.card.save}
            </a>
            <a
              href={`tel:${person.phoneRaw}`}
              className="btn w-full bg-white/10 text-white backdrop-blur hover:bg-white/20 sm:w-auto"
            >
              <PhoneCall className="h-5 w-5" aria-hidden />
              {t.team.callDirect}
            </a>
          </>
        }
      />

      <section className="band-grey section">
        <div className="container-x">
          <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-2">
            <div className="flex flex-col items-center text-center">
              <div className="rounded-[2rem] bg-white p-4 shadow-[0_24px_60px_-30px_rgb(200_16_46/0.55)] ring-1 ring-line">
                <QrCode
                  value={buildVCard(person, { compact: true })}
                  label={`${t.card.scan}: ${name}`}
                  className="size-64 sm:size-72"
                />
              </div>
              <p className="mt-4 max-w-xs text-base text-subtle">{t.card.scan}</p>
            </div>

            <div className="card p-8">
              <h2 className="font-display text-2xl font-bold tracking-tight text-fg">{t.card.details}</h2>
              <span className="title-accent mt-3" aria-hidden />
              <ul className="mt-6 space-y-4">
                {details.map((detail) => (
                  <li key={detail.label} className="flex items-start gap-3">
                    <detail.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                    {detail.href ? (
                      <a href={detail.href} className="text-base break-words text-fg hover:text-brand-600">
                        {detail.label}
                      </a>
                    ) : (
                      <span className="text-base text-fg">{detail.label}</span>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-2 sm:grid-cols-2">
                <a href={vcardPath(person)} download className="btn btn-primary min-h-11 text-sm">
                  <Download className="h-4 w-4" aria-hidden />
                  {t.card.save}
                </a>
                <a
                  href={whatsappLink(person.phoneRaw, t.whatsapp.equipment)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost min-h-11 text-sm"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden />
                  {t.actions.whatsapp}
                </a>
              </div>
              <p className="mt-3 text-xs text-subtle">{t.card.saveHint}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
