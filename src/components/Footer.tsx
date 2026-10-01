import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { site } from "@/lib/site";

export default function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const groups = [
    {
      title: t.footer.mainPage,
      links: [{ label: t.nav.home, href: `/${locale}` }],
    },
    {
      title: t.footer.about,
      links: [
        { label: t.about.eyebrow, href: `/${locale}#about` },
        { label: t.nav.shows, href: `/${locale}/shows` },
      ],
    },
    {
      title: t.footer.productsServices,
      links: [
        { label: t.nav.products, href: `/${locale}/products` },
        { label: t.nav.services, href: `/${locale}/services` },
        { label: t.packages.eyebrow, href: `/${locale}/packages` },
        { label: t.nav.artists, href: `/${locale}/artists` },
        { label: t.nav.photos, href: `/${locale}/gallery` },
      ],
    },
    {
      title: t.footer.contactUs,
      links: [
        { label: t.nav.contact, href: `/${locale}/contact` },
        { label: t.nav.blog, href: `/${locale}/blog` },
        { label: t.nav.calculator, href: `/${locale}/sound-calculator` },
        { label: t.areas.eyebrow, href: `/${locale}/areas` },
        { label: t.form.privacyLink, href: `/${locale}/privacy` },
      ],
    },
  ];

  return (
    <footer className="theme-dark relative mt-24 border-t border-line bg-surface">
      <div className="red-rule absolute inset-x-0 top-0" aria-hidden />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href={`/${locale}`} className="flex items-center gap-3">
            <Logo size={48} />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-extrabold tracking-tight text-fg">
                ARJAN GILL
              </span>
              <span className="text-sm font-semibold text-brand-600">{t.hero.subtitle}</span>
            </span>
          </Link>

          <p className="mt-6 flex items-start gap-3 text-base leading-relaxed text-fg">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
            <span>
              {site.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </p>

          <div className="mt-5 space-y-4 text-base text-fg">
            <p className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
              <span className="space-y-2">
                {site.contacts.map((contact, index) => (
                  <span key={contact.phoneRaw} className="block">
                    <span className="block text-sm text-subtle">
                      {index === 0 ? t.team.equipmentInquiry : t.team.liveSoundBooking}
                    </span>
                    <a
                      href={whatsappLink(
                        contact.phoneRaw,
                        index === 0 ? t.whatsapp.equipment : t.whatsapp.booking,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold hover:text-brand-600"
                    >
                      {contact.phone}
                    </a>
                  </span>
                ))}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-brand-600" aria-hidden />
              <a
                href={`mailto:${site.email}`}
                className="break-all font-semibold hover:text-brand-600"
              >
                {site.email.toUpperCase()}
              </a>
            </p>
            <p className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
              <span>
                <span className="block text-sm text-subtle">{t.hours.weekdays}</span>
                <span className="block font-semibold">{t.hours.morning}</span>
                <span className="mt-1 block text-sm text-subtle">{t.hours.sunday}</span>
                <span className="block font-semibold">{t.hours.sundayHours}</span>
              </span>
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-card text-fg transition-colors hover:border-brand-400 hover:text-brand-600"
              >
                <Icon name={social.icon} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {groups.map((group) => (
          <div key={group.title} className="lg:col-span-2">
            <h2 className="font-display text-base font-bold text-fg">{group.title}</h2>
            <ul className="mt-5 space-y-3">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-base text-fg hover:text-brand-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-sm text-subtle sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} <span className="text-fg">AG</span>. {t.footer.rights}
          </p>
          <p>
            {t.footer.designedBy}{" "}
            <a
              href={site.credits.href}
              target="_blank"
              rel="noreferrer"
              className="text-fg hover:text-brand-600"
            >
              {site.credits.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
