import type { ReactNode } from "react";
import { MessageCircle, PhoneCall } from "lucide-react";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { site } from "@/lib/site";

export const HERO_IMAGES = {
  products: "/assets/img/heroes/products.jpg",
  services: "/assets/img/heroes/services.jpg",
  shows: "/assets/img/heroes/shows.jpg",
  artists: "/assets/img/heroes/artists.jpg",
  packages: "/assets/img/heroes/packages.jpg",
  gallery: "/assets/img/heroes/gallery.jpg",
  blog: "/assets/img/heroes/blog.jpg",
  calculator: "/assets/img/heroes/calculator.jpg",
  areas: "/assets/img/heroes/areas.jpg",
  stage: "/assets/img/hero-stage.jpg",
} as const;

/**
 * The dark, full-bleed hero used at the top of every inner page: a stage
 * photo under a red-lit overlay, breadcrumbs, a large headline and the two
 * main actions. Falls back to the red stage glow if the photo is missing.
 */
export default function PageHero({
  locale,
  t,
  image,
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  size = "lg",
  children,
}: {
  locale: Locale;
  t: Dictionary;
  image: string;
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  /** Replaces the default Call / WhatsApp buttons; pass null to hide them. */
  actions?: ReactNode | null;
  size?: "lg" | "md";
  children?: ReactNode;
}) {
  const defaultActions = (
    <>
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
    </>
  );
  const shownActions = actions === undefined ? defaultActions : actions;

  return (
    <section
      data-dark-hero
      className={`theme-dark hero-backdrop relative isolate flex flex-col justify-end overflow-hidden text-white ${
        size === "lg" ? "min-h-[74svh] pb-16 sm:pb-20" : "min-h-[52svh] pb-12 sm:pb-14"
      } pt-28 sm:pt-32`}
      style={{ "--hero-image": `url("${image}")` } as React.CSSProperties}
    >
      <div className="red-rule absolute inset-x-0 top-0" aria-hidden />
      {/* Left-to-right shade keeps the headline readable over busy photos. */}
      <div
        className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"
        aria-hidden
      />

      <div className="container-x relative">
        {breadcrumbs ? <Breadcrumbs locale={locale} items={breadcrumbs} className="mb-8" /> : null}

        <div className="max-w-3xl">
          {eyebrow ? <p className="eyebrow text-base">{eyebrow}</p> : null}
          <h1
            className={`mt-3 font-display leading-[1.02] font-bold tracking-tight ${
              size === "lg" ? "text-5xl sm:text-6xl lg:text-7xl" : "text-4xl sm:text-5xl lg:text-6xl"
            }`}
          >
            {title}
          </h1>
          <span className="title-accent mt-6" aria-hidden />
          {description ? (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
              {description}
            </p>
          ) : null}
          {shownActions ? (
            <div className="mt-9 flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
              {shownActions}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}
