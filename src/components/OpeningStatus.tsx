"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import { openingHours } from "@/lib/site";

const DAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/** Current weekday and minutes-from-midnight in India (IST), regardless of the visitor's clock. */
function indiaNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const values: Record<string, string> = {};
  for (const part of parts) values[part.type] = part.value;

  const day = DAY_INDEX[values.weekday] ?? 0;
  const hour = Number(values.hour === "24" ? "0" : values.hour);
  const minute = Number(values.minute);
  return { day, minutes: hour * 60 + minute };
}

function isOpenNow() {
  const { day, minutes } = indiaNow();
  const today = openingHours.find((entry) => entry.day === day);
  if (!today) return false;
  return minutes >= today.open && minutes < today.close;
}

export default function OpeningStatus({ t }: { t: Dictionary }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    queueMicrotask(() => setOpen(isOpenNow()));
    const timer = setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => clearInterval(timer);
  }, []);

  if (open === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-base font-semibold ${
        open ? "bg-emerald-50 text-emerald-700" : "bg-surface-strong text-fg"
      }`}
    >
      <span
        className={`h-3 w-3 rounded-full ${open ? "bg-emerald-600" : "bg-zinc-400"}`}
        aria-hidden
      />
      {open ? t.contact.openNow : t.contact.closedNow}
    </span>
  );
}
