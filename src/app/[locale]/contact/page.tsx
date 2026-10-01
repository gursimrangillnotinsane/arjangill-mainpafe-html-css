import type { Metadata } from "next";
import OrderForm from "@/components/OrderForm";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import ContactCards from "@/components/ContactCards";
import Contact from "@/components/sections/Contact";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: t.contact.title,
    description: t.contact.subtitle,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: alternatesFor("/contact"),
    },
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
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
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        description={t.contact.subtitle}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: t.nav.contact }]}
      />
      <Contact t={t} headless />
      <ContactCards locale={locale} t={t} />
      <section className="band-rose section">
        <div className="container-x">
          <SectionTitle eyebrow={t.form.title} title={t.form.subtitle} />
          <div className="mx-auto mt-12 max-w-3xl">
            <OrderForm locale={locale} t={t} />
          </div>
        </div>
      </section>
    </>
  );
}
