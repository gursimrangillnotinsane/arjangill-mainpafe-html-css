import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ArtistCard from "@/components/ArtistCard";
import Reveal from "@/components/Reveal";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { Artist } from "@/lib/types";

/** Home page strip. Shows featured artists (or the first few) and hides itself when none are published. */
export default function Artists({
  artists,
  locale,
  t,
}: {
  artists: Artist[];
  locale: Locale;
  t: Dictionary;
}) {
  if (artists.length === 0) return null;

  const featured = artists.filter((artist) => artist.featured);
  const shown = (featured.length > 0 ? featured : artists).slice(0, 4);

  return (
    <section id="artists" className="theme-dark section section-glow relative scroll-mt-20 overflow-hidden bg-bg text-white">

      <div className="container-x relative">
        <Reveal className="flex flex-col items-center gap-3 text-center">
          <span className="eyebrow">{t.artists.eyebrow}</span>
          <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {t.artists.title}
          </h2>
          <p className="mt-2 max-w-2xl text-lg leading-relaxed text-subtle sm:text-xl">
            {t.artists.subtitle}
          </p>
        </Reveal>

        <div className="mt-14 flex flex-wrap justify-center gap-4 sm:gap-6 [&>*]:w-[calc(50%-0.5rem)] sm:[&>*]:w-[calc(33%-1rem)] lg:[&>*]:w-[calc(25%-1.125rem)]">
          {shown.map((artist, index) => (
            <Reveal key={artist.id} delay={index * 70}>
              <ArtistCard artist={artist} locale={locale} t={t} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href={`/${locale}/artists`} className="btn btn-ghost">
            {t.artists.viewAll}
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
