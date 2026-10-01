"use client";

import { useEffect, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import type { Locale } from "@/lib/i18n";

const LANG_TAG: Record<Locale, string> = {
  pa: "pa-IN",
  hi: "hi-IN",
  en: "en-IN",
};

export default function ListenButton({
  text,
  label,
  locale,
}: {
  text: string;
  label: string;
  locale: Locale;
}) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!text.trim()) return null;

  const toggle = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANG_TAG[locale];
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="btn btn-ghost w-full sm:w-auto"
      aria-pressed={speaking}
    >
      {speaking ? (
        <Square className="h-5 w-5 text-brand-600" aria-hidden />
      ) : (
        <Volume2 className="h-5 w-5 text-brand-600" aria-hidden />
      )}
      {label}
    </button>
  );
}
