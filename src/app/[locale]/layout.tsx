import { notFound } from "next/navigation";
import BottomBar from "@/components/BottomBar";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LanguageChooser from "@/components/LanguageChooser";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { servicePages, serviceText } from "@/lib/services";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);

  return (
    <>
      <LocalBusinessSchema />
      <LanguageChooser locale={locale} t={t} />
      <Header
        locale={locale}
        t={t}
        services={servicePages.map((service) => ({
          slug: service.slug,
          icon: service.icon,
          title: serviceText(service.title, locale),
          short: serviceText(service.short, locale),
        }))}
      />
      <main className="flex-1 pb-24 lg:pb-0">{children}</main>
      <Footer locale={locale} t={t} />
      <BottomBar locale={locale} t={t} />
      <FloatingActions t={t} />
    </>
  );
}
