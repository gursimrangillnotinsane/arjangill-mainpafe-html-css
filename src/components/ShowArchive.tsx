"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/Reveal";
import ShowCard from "@/components/ShowCard";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { Show } from "@/lib/types";

export default function ShowArchive({
  shows,
  locale,
  t,
}: {
  shows: Show[];
  locale: Locale;
  t: Dictionary;
}) {
  const [city, setCity] = useState("all");
  const [year, setYear] = useState("all");

  const cities = useMemo(
    () =>
      Array.from(new Set(shows.map((show) => show.city).filter(Boolean))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [shows],
  );

  const years = useMemo(
    () =>
      Array.from(
        new Set(shows.map((show) => show.date.slice(0, 4)).filter((value) => value.length === 4)),
      ).sort((a, b) => b.localeCompare(a)),
    [shows],
  );

  const filtered = useMemo(
    () =>
      shows.filter(
        (show) =>
          (city === "all" || show.city === city) &&
          (year === "all" || show.date.startsWith(year)),
      ),
    [shows, city, year],
  );

  if (shows.length === 0) {
    return (
      <p className="mt-12 rounded-2xl border border-line bg-surface px-6 py-12 text-center text-subtle">
        {t.shows.empty}
      </p>
    );
  }

  const chip = (active: boolean) =>
    `min-h-12 rounded-full border-2 px-5 py-2 text-base font-semibold transition-colors ${
      active
        ? "border-brand-400 bg-brand-50 text-brand-400"
        : "border-line bg-card text-fg hover:border-brand-400"
    }`;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={() => setCity("all")} className={chip(city === "all")}>
          {t.shows.allCities}
        </button>
        {cities.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setCity(value)}
            className={chip(city === value)}
          >
            {value}
          </button>
        ))}
      </div>

      {years.length > 1 ? (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => setYear("all")} className={chip(year === "all")}>
            {t.shows.allYears}
          </button>
          {years.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setYear(value)}
              className={chip(year === value)}
            >
              {value}
            </button>
          ))}
        </div>
      ) : null}

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((show, index) => (
          <Reveal key={show.id} delay={(index % 3) * 60}>
            <ShowCard show={show} locale={locale} t={t} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
