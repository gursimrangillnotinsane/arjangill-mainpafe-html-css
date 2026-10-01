import Reveal from "@/components/Reveal";
import ShowCard from "@/components/ShowCard";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { Show } from "@/lib/types";

/** "Used at these live shows" on a product page: proof the gear is used on real stages. */
export default function ProductShows({ shows, locale, t }: { shows: Show[]; locale: Locale; t: Dictionary }) {
  if (shows.length === 0) return null;
  return (
    <section className="mt-20">
      <p className="eyebrow">{t.shows.eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        {t.products.usedAtTitle}
      </h2>
      <span className="title-accent mt-3" aria-hidden />
      <p className="mt-4 text-lg text-subtle">{t.products.usedAtSubtitle}</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shows.slice(0, 6).map((show, index) => (
          <Reveal key={show.id} delay={index * 60}>
            <ShowCard show={show} locale={locale} t={t} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
