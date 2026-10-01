import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import SmartImage from "@/components/SmartImage";
import type { Dictionary, Locale } from "@/lib/i18n";
import { showCaption, showTitle, type Show } from "@/lib/types";

export default function ShowCard({
  show,
  locale,
  t,
}: {
  show: Show;
  locale: Locale;
  t: Dictionary;
}) {
  const title = showTitle(show, locale);
  const caption = showCaption(show, locale);
  const year = show.date ? show.date.slice(0, 4) : "";

  return (
    <Link
      href={`/${locale}/shows/${show.slug}`}
      className="card card-hover group flex h-full flex-col overflow-hidden"
    >
      <SmartImage
        src={show.photos[0] || undefined}
        alt={caption || title}
        label={title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        wrapperClassName="aspect-4/3 w-full"
      />
      <span className="flex flex-1 flex-col p-5">
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-subtle">
          {show.date ? (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-brand-600" aria-hidden />
              {year || show.date}
            </span>
          ) : null}
          {show.city ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-brand-600" aria-hidden />
              {show.city}
            </span>
          ) : null}
          {show.crowdSize ? (
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-brand-600" aria-hidden />
              {show.crowdSize.toLocaleString("en-IN")}
            </span>
          ) : null}
        </span>
        <span className="mt-2 font-display text-lg font-bold text-fg">{title}</span>
        {show.venue ? <span className="mt-1 text-sm text-subtle">{show.venue}</span> : null}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-600">
          {t.shows.viewShow}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </span>
    </Link>
  );
}
