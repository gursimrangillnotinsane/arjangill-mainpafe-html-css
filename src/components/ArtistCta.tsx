import Link from "next/link";
import { MessageCircle, PhoneCall } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { site } from "@/lib/site";

/** "Want the same sound?" box shown under the artist pages. */
export default function ArtistCta({ locale, t }: { locale: Locale; t: Dictionary }) {
  const booking = site.contacts[1];

  return (
    <div className="theme-dark relative mt-16 overflow-hidden rounded-3xl bg-[#0a0a0b] px-6 py-10 text-white sm:px-10">
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-600/35 blur-3xl"
        aria-hidden
      />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t.artists.ctaTitle}</h2>
          <p className="mt-3 text-white/75">{t.artists.ctaText}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={`tel:${booking.phoneRaw}`} className="btn btn-primary">
            <PhoneCall className="h-5 w-5" aria-hidden />
            {t.actions.callNow}
          </a>
          <a
            href={whatsappLink(booking.phoneRaw, t.whatsapp.booking)}
            target="_blank"
            rel="noreferrer"
            className="btn bg-emerald-600 text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            {t.actions.whatsapp}
          </a>
          <Link href={`/${locale}#order`} className="btn border border-white/25 text-white hover:bg-white/10">
            {t.actions.callBack}
          </Link>
        </div>
      </div>
    </div>
  );
}
