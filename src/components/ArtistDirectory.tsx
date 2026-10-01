"use client";

import { useMemo, useState } from "react";
import ArtistCard from "@/components/ArtistCard";
import Reveal from "@/components/Reveal";
import type { Dictionary, Locale } from "@/lib/i18n";
import { artistName, type Artist } from "@/lib/types";

export default function ArtistDirectory({
  artists,
  locale,
  t,
}: {
  artists: Artist[];
  locale: Locale;
  t: Dictionary;
}) {
  const [genre, setGenre] = useState("all");
  const [eventType, setEventType] = useState("all");
  const [bookableOnly, setBookableOnly] = useState(false);
  const [query, setQuery] = useState("");

  const genres = useMemo(
    () => Array.from(new Set(artists.flatMap((artist) => artist.genres))).sort(),
    [artists],
  );
  const eventTypes = useMemo(
    () => Array.from(new Set(artists.flatMap((artist) => artist.eventTypes))).sort(),
    [artists],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return artists.filter((artist) => {
      if (bookableOnly && !artist.bookable) return false;
      if (genre !== "all" && !artist.genres.includes(genre)) return false;
      if (eventType !== "all" && !artist.eventTypes.includes(eventType)) return false;
      if (needle && !artistName(artist, locale).toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [artists, bookableOnly, genre, eventType, query, locale]);

  const chip = (active: boolean) =>
    `min-h-12 rounded-full border-2 px-5 py-2 text-base font-semibold transition-colors ${
      active
        ? "border-brand-400 bg-brand-50 text-brand-400"
        : "border-line bg-card text-fg hover:border-brand-400"
    }`;

  const hasFilters = genres.length > 0 || eventTypes.length > 0;

  return (
    <div>
      {hasFilters || artists.length > 4 ? (
        <div className="space-y-4">
          {artists.length > 4 ? (
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.nav.artists}
              className="mx-auto block w-full max-w-md rounded-full border-2 border-line bg-card px-5 py-3 text-base text-fg outline-none focus:border-brand-400"
            />
          ) : null}

          {genres.length > 0 ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button type="button" onClick={() => setGenre("all")} className={chip(genre === "all")}>
                {t.products.filterAll}
              </button>
              {genres.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setGenre(value)}
                  className={chip(genre === value)}
                >
                  {value}
                </button>
              ))}
            </div>
          ) : null}

          {eventTypes.length > 0 ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setEventType("all")}
                className={chip(eventType === "all")}
              >
                {t.products.filterAll}
              </button>
              {eventTypes.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setEventType(value)}
                  className={chip(eventType === value)}
                >
                  {value}
                </button>
              ))}
            </div>
          ) : null}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setBookableOnly((value) => !value)}
              aria-pressed={bookableOnly}
              className={chip(bookableOnly)}
            >
              {t.actions.bookNow}
            </button>
          </div>
        </div>
      ) : null}

      {filtered.length > 0 ? (
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {filtered.map((artist, index) => (
            <Reveal key={artist.id} delay={(index % 4) * 70}>
              <ArtistCard artist={artist} locale={locale} t={t} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="mt-12 rounded-2xl border border-line bg-surface px-6 py-12 text-center text-subtle">
          {t.artists.empty}
        </p>
      )}
    </div>
  );
}
