"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Languages, X } from "lucide-react";
import { localeNames, locales, type Dictionary, type Locale } from "@/lib/i18n";

const SAMPLE: Record<Locale, string> = {
  pa: "ਸਾਊਂਡ ਅਤੇ ਲਾਈਟ",
  hi: "साउंड और लाइट",
  en: "Sound and light",
};

function rememberLocale(locale: Locale) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=${60 * 60 * 24 * 365}`;
}

export default function LanguageChooser({ locale, t }: { locale: Locale; t: Dictionary }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isHome = pathname === `/${locale}`;

  useEffect(() => {
    if (!isHome) return;
    const hasCookie = document.cookie
      .split("; ")
      .some((entry) => entry.startsWith("NEXT_LOCALE="));
    if (!hasCookie) queueMicrotask(() => setOpen(true));
  }, [isHome]);

  const swapLocale = (next: Locale) => {
    const segments = (pathname || `/${locale}`).split("/").filter(Boolean);
    segments[0] = next;
    return `/${segments.join("/")}`;
  };

  const choose = (next: Locale) => {
    rememberLocale(next);
    setOpen(false);
    router.replace(swapLocale(next), { scroll: false });
  };

  const keepCurrent = () => {
    rememberLocale(locale);
    setOpen(false);
  };

  if (!open) return null;

  // A small, non-blocking card: full-screen language gates hide the page from
  // first-time visitors and count as intrusive interstitials for search.
  return (
    <div
      role="dialog"
      aria-label={t.chooser.title}
      className="fixed inset-x-3 bottom-[5.25rem] z-[60] mx-auto max-w-md rounded-3xl border border-line bg-bg/95 p-5 shadow-2xl backdrop-blur-xl lg:bottom-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <Languages className="h-5 w-5 text-brand-600" aria-hidden />
          <p className="font-display text-lg font-semibold tracking-tight text-fg">
            {t.chooser.title}
          </p>
        </div>
        <button
          type="button"
          onClick={keepCurrent}
          aria-label={t.chooser.continue}
          className="-m-1 inline-flex h-8 w-8 items-center justify-center rounded-full text-subtle hover:bg-surface hover:text-fg"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {locales.map((entry) => (
          <button
            key={entry}
            type="button"
            onClick={() => (entry === locale ? keepCurrent() : choose(entry))}
            className={`flex flex-col items-center gap-0.5 rounded-2xl px-2 py-3 transition-colors ${
              entry === locale ? "bg-fg text-bg" : "bg-surface text-fg hover:bg-surface-strong"
            }`}
          >
            <span className="font-semibold">{localeNames[entry]}</span>
            <span className={`text-xs ${entry === locale ? "opacity-70" : "text-subtle"}`}>
              {SAMPLE[entry]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
