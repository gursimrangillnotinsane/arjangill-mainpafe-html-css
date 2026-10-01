"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { site } from "@/lib/site";

export default function FloatingActions({ t }: { t: Dictionary }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-24 right-5 z-40 hidden flex-col items-center gap-3 lg:bottom-6 lg:flex">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-card text-fg shadow-sm transition-opacity hover:border-brand-400 hover:text-brand-600 ${
          visible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ArrowUp className="h-6 w-6" />
      </button>

      <a
        href={whatsappLink(site.contacts[0].phoneRaw, t.whatsapp.equipment)}
        target="_blank"
        rel="noreferrer"
        aria-label={t.actions.whatsapp}
        className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}
