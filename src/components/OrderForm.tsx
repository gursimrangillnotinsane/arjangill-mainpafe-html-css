"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AudioLines,
  CheckCircle2,
  Hammer,
  Loader2,
  Package,
  PhoneCall,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { normalizePhoneInput, whatsappLink } from "@/lib/phone";
import { site } from "@/lib/site";

const needIcons = [ShoppingBag, AudioLines, Wrench, Hammer, Package];

export default function OrderForm({
  locale,
  t,
  productId,
  productName,
}: {
  locale: Locale;
  t: Dictionary;
  productId?: number;
  productName?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [callTime, setCallTime] = useState("");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const digits = normalizePhoneInput(phone);

    if (!name.trim() || digits.length !== 10) {
      setError(digits.length !== 10 ? t.form.errorPhone : t.form.errorRequired);
      return;
    }

    setSending(true);
    setError("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: digits,
          need,
          productId: productId ?? null,
          productName: productName ?? "",
          eventDate,
          location,
          callTime,
          note,
          locale,
          website,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? t.form.errorGeneric);
      }

      window.plausible?.("lead_submit", { props: { need, locale } });
      window.gtag?.("event", "lead_submit", { need, locale });
      setDone(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : t.form.errorGeneric);
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" aria-hidden />
        <p className="mt-5 font-display text-2xl font-extrabold text-fg">{t.form.thanks}</p>
        <p className="mt-3 text-base text-fg">{t.form.thanksNote}</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={`tel:${site.contacts[0].phoneRaw}`} className="btn btn-primary">
            <PhoneCall className="h-5 w-5" aria-hidden />
            {t.actions.callNow}
          </a>
          <a
            href={whatsappLink(site.contacts[0].phoneRaw, t.whatsapp.equipment)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            {t.actions.whatsapp}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6 sm:p-8">
      {productName ? (
        <p className="mb-6 rounded-xl border border-line bg-surface px-4 py-3 text-base text-fg">
          <span className="text-subtle">{t.form.product}: </span>
          <span className="font-semibold">{productName}</span>
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-base font-semibold text-fg">{t.form.name}</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            className="w-full rounded-xl border-2 border-line bg-card px-4 py-4 text-lg text-fg outline-none focus:border-brand-400"
            placeholder={t.form.name}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-base font-semibold text-fg">{t.form.phone}</span>
          <span className="flex items-stretch overflow-hidden rounded-xl border-2 border-line bg-card focus-within:border-brand-400">
            <span className="flex items-center bg-surface px-4 text-lg font-semibold text-fg">
              +91
            </span>
            <input
              value={phone}
              onChange={(event) => setPhone(normalizePhoneInput(event.target.value))}
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              className="w-full bg-card px-4 py-4 text-lg tracking-widest text-fg outline-none"
              placeholder={t.form.phoneHint}
            />
          </span>
        </label>
      </div>

      <fieldset className="mt-7">
        <legend className="mb-3 text-base font-semibold text-fg">{t.form.need}</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {t.form.needOptions.map((option, index) => {
            const Icon = needIcons[index] ?? ShoppingBag;
            const active = need === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setNeed(active ? "" : option)}
                aria-pressed={active}
                className={`flex min-h-[7rem] flex-col items-center justify-center gap-2 rounded-2xl border-2 px-2 py-4 text-center text-base font-semibold transition-colors ${
                  active
                    ? "border-brand-400 bg-brand-50 text-brand-400"
                    : "border-line bg-card text-fg hover:border-brand-400"
                }`}
              >
                <Icon className="h-8 w-8 text-brand-600" aria-hidden />
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <details className="mt-7 rounded-xl border border-line bg-surface p-4">
        <summary className="cursor-pointer text-base font-semibold text-fg">
          {t.form.extras}
        </summary>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-base font-semibold text-fg">{t.form.eventDate}</span>
            <input
              type="date"
              value={eventDate}
              onChange={(event) => setEventDate(event.target.value)}
              className="w-full rounded-xl border-2 border-line bg-card px-4 py-3 text-base text-fg outline-none focus:border-brand-400"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-base font-semibold text-fg">{t.form.location}</span>
            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="w-full rounded-xl border-2 border-line bg-card px-4 py-3 text-base text-fg outline-none focus:border-brand-400"
              placeholder={t.form.location}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-base font-semibold text-fg">{t.form.callTime}</span>
            <select
              value={callTime}
              onChange={(event) => setCallTime(event.target.value)}
              className="w-full rounded-xl border-2 border-line bg-card px-4 py-3 text-base text-fg outline-none focus:border-brand-400"
            >
              <option value="">{t.form.anyTime}</option>
              <option value="morning">{t.form.morning}</option>
              <option value="evening">{t.form.evening}</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-base font-semibold text-fg">{t.form.extras}</span>
            <input
              value={note}
              onChange={(event) => setNote(event.target.value)}
              className="w-full rounded-xl border-2 border-line bg-card px-4 py-3 text-base text-fg outline-none focus:border-brand-400"
            />
          </label>
        </div>
      </details>

      {/* Honeypot: hidden from people, tempting for bots. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          {t.form.honeypot}
          <input
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </label>
      </div>

      {error ? (
        <p className="mt-6 rounded-xl border-2 border-red-200 bg-red-50 px-4 py-3 text-base font-semibold text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className="btn mt-7 w-full bg-emerald-600 text-lg text-white hover:bg-emerald-700 disabled:opacity-70"
      >
        {sending ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : null}
        {sending ? t.form.sending : t.form.submit}
      </button>

      <p className="mt-4 text-center text-sm leading-relaxed text-subtle">
        {t.form.consent}{" "}
        <Link
          href={`/${locale}/privacy`}
          className="font-semibold text-brand-600 underline-offset-4 hover:underline"
        >
          {t.form.privacyLink}
        </Link>
      </p>
    </form>
  );
}
