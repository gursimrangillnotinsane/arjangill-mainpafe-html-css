"use client";

import { useMemo, useState } from "react";
import { MessageCircle, Speaker, Volume2, Waves } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import {
  calculate,
  eventTypes,
  stageContents,
  type Environment,
  type EventType,
  type StageContent,
} from "@/lib/calculator";
import { whatsappLink } from "@/lib/phone";
import { site } from "@/lib/site";

export default function SoundCalculator({ t }: { t: Dictionary }) {
  const [eventType, setEventType] = useState<EventType>("wedding");
  const [environment, setEnvironment] = useState<Environment>("outdoor");
  const [content, setContent] = useState<StageContent>("dj");
  const [guests, setGuests] = useState("500");

  const result = useMemo(
    () => calculate({ eventType, environment, guests: Number(guests) || 0, content }),
    [eventType, environment, guests, content],
  );

  const chip = (active: boolean) =>
    `min-h-12 rounded-full border-2 px-5 py-2 text-base font-semibold transition-colors ${
      active
        ? "border-brand-400 bg-brand-50 text-brand-400"
        : "border-line bg-card text-fg hover:border-brand-400"
    }`;

  const message = [
    `${t.calculator.resultTitle}:`,
    `${t.calculator.watts}: ${result.watts.toLocaleString("en-IN")} W`,
    `${t.calculator.tops}: ${result.tops}`,
    `${t.calculator.subs}: ${result.subs}`,
    `${t.calculator.priceBand}: ${result.priceBand} ${t.calculator.perDay}`,
    `${t.calculator.eventType}: ${t.calculator.eventTypes[eventType]}`,
    `${t.calculator.guests} ${guests}`,
  ].join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-7">
        <fieldset>
          <legend className="mb-3 text-base font-semibold text-fg">
            {t.calculator.eventType}
          </legend>
          <div className="flex flex-wrap gap-3">
            {eventTypes.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setEventType(value)}
                className={chip(eventType === value)}
              >
                {t.calculator.eventTypes[value]}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-base font-semibold text-fg">
            {t.calculator.environment}
          </legend>
          <div className="flex flex-wrap gap-3">
            {(["indoor", "outdoor"] as Environment[]).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setEnvironment(value)}
                className={chip(environment === value)}
              >
                {value === "indoor" ? t.calculator.indoor : t.calculator.outdoor}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-base font-semibold text-fg">
            {t.calculator.content}
          </legend>
          <div className="flex flex-wrap gap-3">
            {stageContents.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setContent(value)}
                className={chip(content === value)}
              >
                {t.calculator.contents[value]}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-2 block text-base font-semibold text-fg">
            {t.calculator.guests}
          </span>
          <input
            type="number"
            min={20}
            max={200000}
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            className="w-full rounded-xl border-2 border-line bg-card px-4 py-4 text-lg text-fg outline-none focus:border-brand-400"
          />
        </label>
      </div>

      <div className="card h-fit p-6 sm:p-8">
        <h3 className="font-display text-xl font-bold text-fg">{t.calculator.resultTitle}</h3>

        <dl className="mt-6 space-y-4">
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
            <dt className="flex items-center gap-2 text-base text-subtle">
              <Waves className="h-5 w-5 text-brand-600" aria-hidden />
              {t.calculator.watts}
            </dt>
            <dd className="font-display text-2xl font-extrabold text-fg">
              {result.watts.toLocaleString("en-IN")} W
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
            <dt className="flex items-center gap-2 text-base text-subtle">
              <Speaker className="h-5 w-5 text-brand-600" aria-hidden />
              {t.calculator.tops}
            </dt>
            <dd className="font-display text-2xl font-extrabold text-fg">{result.tops}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
            <dt className="flex items-center gap-2 text-base text-subtle">
              <Volume2 className="h-5 w-5 text-brand-600" aria-hidden />
              {t.calculator.subs}
            </dt>
            <dd className="font-display text-2xl font-extrabold text-fg">{result.subs}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-base text-subtle">{t.calculator.priceBand}</dt>
            <dd className="font-display text-2xl font-extrabold text-brand-600">
              {result.priceBand}
            </dd>
          </div>
        </dl>
        <p className="mt-2 text-right text-sm text-subtle">{t.calculator.perDay}</p>

        <a
          href={whatsappLink(site.contacts[0].phoneRaw, message)}
          target="_blank"
          rel="noreferrer"
          className="btn w-full bg-emerald-600 text-white hover:bg-emerald-700 mt-6"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          {t.calculator.cta}
        </a>

        <p className="mt-4 text-sm leading-relaxed text-subtle">{t.calculator.disclaimer}</p>
      </div>
    </div>
  );
}
