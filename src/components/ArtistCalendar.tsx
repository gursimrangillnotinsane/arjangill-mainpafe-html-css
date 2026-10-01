"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { showTitle, type Show } from "@/lib/types";

function parseDate(value: string) {
  const [year, month, day] = value.split("-").map((part) => Number.parseInt(part, 10));
  if (!year || !month || !day) return null;
  return { year, month: month - 1, day };
}

export default function ArtistCalendar({
  shows,
  locale,
  t,
}: {
  shows: Show[];
  locale: Locale;
  t: Dictionary;
}) {
  const byDate = useMemo(() => {
    const map = new Map<string, Show[]>();
    for (const show of shows) {
      if (!show.date) continue;
      const list = map.get(show.date) ?? [];
      list.push(show);
      map.set(show.date, list);
    }
    return map;
  }, [shows]);

  const initial = useMemo(() => {
    const dated = shows
      .map((show) => parseDate(show.date))
      .filter((value): value is { year: number; month: number; day: number } => value !== null)
      .sort((a, b) => b.year - a.year || b.month - a.month || b.day - a.day);
    if (dated[0]) return { year: dated[0].year, month: dated[0].month };
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  }, [shows]);

  const [cursor, setCursor] = useState(initial);
  const [selected, setSelected] = useState<string | null>(null);

  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(new Date(cursor.year, cursor.month, 1));

  const weekdays = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, { weekday: "short" });
    return Array.from({ length: 7 }, (_, index) =>
      formatter.format(new Date(2023, 0, 1 + index)),
    );
  }, [locale]);

  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
  const startWeekday = new Date(cursor.year, cursor.month, 1).getDay();

  const move = (delta: number) => {
    setSelected(null);
    setCursor((current) => {
      const next = new Date(current.year, current.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const monthShows = shows.filter((show) => {
    const parsed = parseDate(show.date);
    return parsed && parsed.year === cursor.year && parsed.month === cursor.month;
  });

  const activeShows = selected
    ? (byDate.get(selected) ?? [])
    : monthShows.slice(0, 1);

  const iso = (day: number) =>
    `${cursor.year}-${String(cursor.month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
        <div>
          <h3 className="font-display text-xl font-bold text-fg">{t.calendar.title}</h3>
          <p className="mt-1 text-sm text-subtle">{monthLabel}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={t.calendar.prev}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-brand-400 hover:text-brand-400"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={t.calendar.next}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-brand-400 hover:text-brand-400"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase tracking-wide text-subtle">
          {weekdays.map((day) => (
            <span key={day} className="py-2">
              {day}
            </span>
          ))}
        </div>

        <div className="mt-1 grid grid-cols-7 gap-1">
          {Array.from({ length: startWeekday }, (_, index) => (
            <span key={`blank-${index}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, index) => {
            const day = index + 1;
            const dateKey = iso(day);
            const dayShows = byDate.get(dateKey) ?? [];
            const hasShows = dayShows.length > 0;
            const isSelected = selected === dateKey;
            return (
              <button
                key={dateKey}
                type="button"
                disabled={!hasShows}
                onClick={() => setSelected(isSelected ? null : dateKey)}
                aria-label={hasShows ? `${day}: ${dayShows.map((s) => showTitle(s, locale)).join(", ")}` : String(day)}
                className={`relative flex aspect-square items-center justify-center rounded-xl text-sm font-semibold transition-colors ${
                  hasShows
                    ? isSelected
                      ? "bg-brand-500 text-white"
                      : "bg-brand-50 text-brand-400 hover:bg-brand-100"
                    : "text-subtle/60"
                }`}
              >
                {day}
                {hasShows && !isSelected ? (
                  <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-brand-400" />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="mt-5 space-y-3 border-t border-line pt-5">
          {activeShows.length === 0 ? (
            <p className="text-sm text-subtle">{t.calendar.empty}</p>
          ) : (
            activeShows.map((show) => (
              <Link
                key={show.id}
                href={`/${locale}/shows/${show.slug}`}
                className="flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-brand-400"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-400">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-fg">{showTitle(show, locale)}</span>
                  <span className="block text-sm text-subtle">
                    {[show.date, show.venue, show.city].filter(Boolean).join(" · ")}
                  </span>
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
