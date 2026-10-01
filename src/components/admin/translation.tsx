"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";

/**
 * A localized field set: the English key plus its Punjabi and Hindi siblings,
 * e.g. ["name", "namePa", "nameHi"].
 */
export type LocalizedKeys<F> = readonly [keyof F & string, keyof F & string, keyof F & string];

type Translated = { pa: Record<string, string>; hi: Record<string, string> };

type TranslationContextValue = {
  enabled: boolean;
  autoTranslate: boolean;
  setAutoTranslate: (value: boolean) => void;
  translate: (fields: Record<string, string>) => Promise<Translated | null>;
};

const TranslationContext = createContext<TranslationContextValue>({
  enabled: false,
  autoTranslate: false,
  setAutoTranslate: () => {},
  translate: async () => null,
});

const AUTO_KEY = "ag-admin-auto-translate";

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [autoTranslate, setAuto] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/translate", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { enabled: false }))
      .then((data: { enabled?: boolean }) => {
        if (active) setEnabled(Boolean(data.enabled));
      })
      .catch(() => {});
    try {
      const stored = window.localStorage.getItem(AUTO_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a stored preference once on mount
      if (stored !== null) setAuto(stored === "1");
    } catch {}
    return () => {
      active = false;
    };
  }, []);

  const setAutoTranslate = useCallback((value: boolean) => {
    setAuto(value);
    try {
      window.localStorage.setItem(AUTO_KEY, value ? "1" : "0");
    } catch {}
  }, []);

  const translate = useCallback(async (fields: Record<string, string>) => {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields }),
    }).catch(() => null);
    if (!response) {
      toast.error("Translation failed. Check your connection.");
      return null;
    }
    const data = (await response.json().catch(() => ({}))) as Partial<Translated> & {
      error?: string;
    };
    if (!response.ok || !data.pa || !data.hi) {
      toast.error(data.error ?? "Translation failed.");
      return null;
    }
    return { pa: data.pa, hi: data.hi };
  }, []);

  return (
    <TranslationContext.Provider value={{ enabled, autoTranslate, setAutoTranslate, translate }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  return useContext(TranslationContext);
}

/**
 * Translate the English value of each localized field set and write the
 * results into the Punjabi and Hindi keys. With `onlyMissing`, a language is
 * only filled when it is empty, so hand-written translations are kept.
 */
export async function applyTranslations<F extends Record<string, unknown>>(
  form: F,
  sets: readonly LocalizedKeys<F>[],
  translate: TranslationContextValue["translate"],
  { onlyMissing }: { onlyMissing: boolean },
): Promise<{ form: F; count: number } | null> {
  const text = (key: string) => {
    const value = form[key];
    return typeof value === "string" ? value : "";
  };

  const wanted = sets.filter(
    ([en, pa, hi]) =>
      text(en).trim() !== "" && (!onlyMissing || text(pa).trim() === "" || text(hi).trim() === ""),
  );
  if (wanted.length === 0) return { form, count: 0 };

  const result = await translate(Object.fromEntries(wanted.map(([en]) => [en, text(en)])));
  if (!result) return null;

  const next: Record<string, unknown> = { ...form };
  let count = 0;
  for (const [en, pa, hi] of wanted) {
    if (result.pa[en] && (!onlyMissing || text(pa).trim() === "")) {
      next[pa] = result.pa[en];
      count += 1;
    }
    if (result.hi[en] && (!onlyMissing || text(hi).trim() === "")) {
      next[hi] = result.hi[en];
      count += 1;
    }
  }
  return { form: next as F, count };
}

/** How many of the Punjabi/Hindi slots are filled, for completeness badges. */
export function translationCoverage<F extends Record<string, unknown>>(
  form: F,
  sets: readonly LocalizedKeys<F>[],
) {
  let total = 0;
  let done = 0;
  for (const [en, pa, hi] of sets) {
    if (typeof form[en] !== "string" || (form[en] as string).trim() === "") continue;
    total += 2;
    if (typeof form[pa] === "string" && (form[pa] as string).trim()) done += 1;
    if (typeof form[hi] === "string" && (form[hi] as string).trim()) done += 1;
  }
  return { total, done };
}
