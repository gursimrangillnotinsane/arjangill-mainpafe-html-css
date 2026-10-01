import Link from "next/link";
import { preload } from "react-dom";
import { ChevronRight, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { keyStats, site } from "@/lib/site";

const HERO_IMAGE = "/assets/img/hero-stage.jpg";

export default function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  preload(HERO_IMAGE, { as: "image", fetchPriority: "high" });

  const stats = [
    { value: `${keyStats.years}+`, label: t.stats.years },
    { value: `${keyStats.liveShows.toLocaleString("en-IN")}+`, label: t.stats.shows },
    { value: `${keyStats.happyClients.toLocaleString("en-IN")}+`, label: t.stats.clients },
  ];

  return (
    <section
      id="hero"
      data-dark-hero
      className="theme-dark hero-backdrop relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-16 text-center sm:pb-20 text-white sm:pt-32"
      style={{ "--hero-image": `url("${HERO_IMAGE}")` } as React.CSSProperties}
    >
      <p className="relative inline-flex items-center gap-2 text-sm font-medium text-white/70 sm:text-base">
        <MapPin className="h-4 w-4 text-[#ff6961]" aria-hidden />
        {t.hero.badge}
      </p>

      <div className="red-rule absolute inset-x-0 top-0" aria-hidden />
      <h1 className="text-gradient relative mt-5 max-w-5xl pb-2 font-display text-5xl leading-[1.02] font-bold tracking-tight sm:text-7xl lg:text-8xl">
        {t.hero.headline}
      </h1>

      <p className="relative mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
        {t.hero.description}
      </p>

      <div className="relative mt-10 flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
        <a href={`tel:${site.contacts[0].phoneRaw}`} className="btn btn-primary w-full sm:w-auto">
          <PhoneCall className="h-5 w-5" aria-hidden />
          {t.actions.callNow}
        </a>
        <a
          href={whatsappLink(site.contacts[0].phoneRaw, t.whatsapp.equipment)}
          target="_blank"
          rel="noreferrer"
          className="btn w-full bg-white/10 text-white backdrop-blur hover:bg-white/20 sm:w-auto"
        >
          <MessageCircle className="h-5 w-5 text-[#30d158]" aria-hidden />
          {t.actions.whatsapp}
        </a>
      </div>

      <Link href={`/${locale}#packages`} className="link-more relative mt-6 text-base">
        {t.booking.teaser}
        <ChevronRight className="h-4 w-4" aria-hidden />
      </Link>

      <dl className="relative mt-16 grid w-full max-w-3xl grid-cols-3 divide-x divide-white/15 sm:mt-20">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse gap-1 px-2 sm:px-6">
            <dt className="text-xs leading-snug text-white/60 sm:text-sm">{stat.label}</dt>
            <dd className="font-display text-3xl font-bold tracking-tight tabular-nums sm:text-5xl">
              {stat.value.replace(/\+$/, "")}
              <span className="text-[#ff453a]">+</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
