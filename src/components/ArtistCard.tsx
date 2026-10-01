import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import SmartImage from "@/components/SmartImage";
import { buildHistory, formatHistoryTag } from "@/lib/artist-history";
import type { Dictionary, Locale } from "@/lib/i18n";
import { artistName, artistRole, type Artist } from "@/lib/types";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function ArtistCard({
  artist,
  locale,
  t,
}: {
  artist: Artist;
  locale: Locale;
  t: Dictionary;
}) {
  const name = artistName(artist, locale);
  const history = buildHistory(artist.events, []);
  const recent = history[0];

  return (
    <Link
      href={`/${locale}/artists/${artist.slug}`}
      className="card card-hover group flex h-full flex-col overflow-hidden"
    >
      <SmartImage
        src={artist.image}
        alt={name}
        label={initials(artist.name)}
        className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
        wrapperClassName="aspect-square w-full"
      />
      <span className="flex flex-1 flex-col p-5">
        <span className="font-display text-lg font-bold text-fg">{name}</span>
        {artistRole(artist, locale) ? (
          <span className="mt-1 text-sm text-subtle">{artistRole(artist, locale)}</span>
        ) : null}
        {recent ? (
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-subtle">
            <MapPin className="h-4 w-4 shrink-0 text-brand-400" aria-hidden />
            {formatHistoryTag(t.calendar.tagTemplate, recent)}
          </span>
        ) : artist.events.length > 0 ? (
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-subtle">
            <CalendarDays className="h-4 w-4 text-brand-400" aria-hidden />
            {artist.events.length} {t.artists.events}
          </span>
        ) : null}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-600">
          {t.artists.viewWork}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </span>
    </Link>
  );
}
