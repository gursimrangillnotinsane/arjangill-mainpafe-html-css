import { AudioLines } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { areas } from "@/lib/site";

/**
 * A slowly scrolling red ribbon of the events we do and the places we serve.
 * The list is rendered twice so the loop is seamless.
 */
export default function Ribbon({ locale, t }: { locale: Locale; t: Dictionary }) {
  const events = Object.values(t.calculator.eventTypes);
  const cities = areas.map((area) => (locale === "pa" ? area.pa : locale === "hi" ? area.hi : area.name));

  // Interleave events and cities: Wedding, Ludhiana, Jagrata, Patiala, ...
  const items: string[] = [];
  const length = Math.max(events.length, cities.length);
  for (let i = 0; i < length; i += 1) {
    if (events[i % events.length]) items.push(events[i % events.length]);
    if (cities[i]) items.push(cities[i]);
  }

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <li key={`${item}-${index}`} className="flex items-center">
          <span className="px-5 text-lg font-semibold whitespace-nowrap sm:px-7 sm:text-xl">{item}</span>
          <AudioLines className="h-5 w-5 text-white/50" aria-hidden />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label={t.areas.title}
      className="theme-red relative overflow-hidden py-4 text-white sm:py-5"
    >
      <div className="marquee-mask flex overflow-hidden">
        <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
