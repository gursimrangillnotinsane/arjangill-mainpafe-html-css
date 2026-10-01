"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight, Menu, PhoneCall, X } from "lucide-react";
import Logo from "@/components/Logo";
import { localeNames, locales, type Dictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

const navItems = [
  { key: "products", suffix: "/products" },
  { key: "services", suffix: "/services" },
  { key: "shows", suffix: "/shows" },
  { key: "photos", suffix: "/gallery" },
  { key: "artists", suffix: "/artists" },
  { key: "calculator", suffix: "/sound-calculator" },
  { key: "blog", suffix: "/blog" },
  { key: "contact", suffix: "/contact" },
] as const;

function useLocaleHref(locale: Locale) {
  const pathname = usePathname();
  return (next: Locale) => {
    const segments = (pathname || `/${locale}`).split("/").filter(Boolean);
    segments[0] = next;
    return `/${segments.join("/")}`;
  };
}

function rememberLocale(locale: Locale) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=${60 * 60 * 24 * 365}`;
}

function LanguageSwitch({ locale, onDark }: { locale: Locale; onDark: boolean }) {
  const hrefFor = useLocaleHref(locale);
  return (
    <div
      className={`flex items-center rounded-full p-0.5 text-sm ${
        onDark ? "bg-white/10" : "bg-surface"
      }`}
    >
      {locales.map((entry) => (
        <Link
          key={entry}
          href={hrefFor(entry)}
          hrefLang={entry}
          scroll={false}
          onClick={() => rememberLocale(entry)}
          aria-current={entry === locale ? "true" : undefined}
          className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
            entry === locale
              ? onDark
                ? "bg-white text-black"
                : "bg-fg text-bg"
              : onDark
                ? "text-white/70 hover:text-white"
                : "text-subtle hover:text-fg"
          }`}
        >
          {localeNames[entry]}
        </Link>
      ))}
    </div>
  );
}

export default function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Transparent, white header while it sits over a dark hero at the top of the page.
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    // Pages stream in after the URL changes (loading screen first), so keep
    // watching the DOM instead of checking once per navigation.
    const check = () => setOverHero(Boolean(document.querySelector("[data-dark-hero]")));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation and lock page scroll while it is open.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with route changes
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isHome = pathname === `/${locale}`;
  const onDark = overHero && !scrolled && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-[background-color,border-color] duration-300 ${
          onDark
            ? "border-b border-transparent bg-transparent"
            : "glass border-b border-line/70"
        }`}
      >
        <div className="container-x flex h-14 items-center justify-between gap-4 lg:h-16">
          <Link
            href={`/${locale}`}
            className="flex shrink-0 items-center gap-2.5"
            aria-label={site.fullName}
            onClick={() => {
              if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Logo size={34} />
            <span
              className={`font-display text-base font-bold tracking-tight ${
                onDark ? "text-white" : "text-fg"
              }`}
            >
              Arjan Gill
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const href = `/${locale}${item.suffix}`;
              const active = !item.suffix.startsWith("#") && pathname.startsWith(href);
              return (
                <Link
                  key={item.key}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3 py-1.5 text-[0.9rem] font-medium transition-colors ${
                    onDark
                      ? "text-white/80 hover:text-[#ff6961]"
                      : active
                        ? "text-brand-600"
                        : "text-subtle hover:text-brand-600"
                  }`}
                >
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LanguageSwitch locale={locale} onDark={onDark} />
            </div>
            <a
              href={`tel:${site.contacts[0].phoneRaw}`}
              className="btn btn-primary hidden min-h-9 px-4 py-1.5 text-sm xl:inline-flex"
            >
              <PhoneCall className="h-4 w-4" aria-hidden />
              {t.actions.callNow}
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${
                onDark ? "text-white hover:bg-white/10" : "text-fg hover:bg-surface"
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="glass fixed inset-x-0 top-14 bottom-0 overflow-y-auto border-t border-line/70 lg:hidden"
        >
          <nav aria-label="Mobile" className="container-x flex flex-col py-6">
            <Link
              href={`/${locale}`}
              className="border-b border-line/70 py-4 font-display text-2xl font-semibold tracking-tight text-fg"
            >
              {t.nav.home}
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={`/${locale}${item.suffix}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line/70 py-4 font-display text-2xl font-semibold tracking-tight text-fg"
              >
                {t.nav[item.key]}
                <ChevronRight className="h-5 w-5 text-subtle" aria-hidden />
              </Link>
            ))}
            <div className="mt-8 flex flex-col gap-4">
              <LanguageSwitch locale={locale} onDark={false} />
              <a href={`tel:${site.contacts[0].phoneRaw}`} className="btn btn-primary w-full">
                <PhoneCall className="h-5 w-5" aria-hidden />
                {t.actions.callNow}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
