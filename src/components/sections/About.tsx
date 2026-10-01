import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import type { Dictionary, Locale } from "@/lib/i18n";

export default function About({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="about" className="band-white section scroll-mt-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] font-bold tracking-tight text-fg sm:text-5xl">
            {t.about.title}
          </h2>
          <p className="mt-6 text-xl leading-relaxed text-subtle">{t.about.lead}</p>

          <ul className="mt-8 space-y-5">
            {t.about.points.map((point) => (
              <li key={point} className="flex gap-4">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-brand-600">
                  <Check className="h-4 w-4" aria-hidden />
                </span>
                <span className="text-base leading-relaxed text-fg">{point}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-base leading-relaxed text-subtle">{t.about.outro}</p>

          <Link href={`/${locale}/gallery`} className="link-more mt-6 text-lg">
            {t.about.cta}
            <ChevronRight className="h-5 w-5" aria-hidden />
          </Link>
        </Reveal>

        <Reveal delay={100}>
          <div className="overflow-hidden rounded-[2rem] bg-surface">
            <SmartImage
              src="/assets/img/abouts.jpg"
              alt={t.about.title}
              label={t.about.eyebrow}
              className="h-full w-full object-cover"
              wrapperClassName="aspect-4/3 w-full"
            />
          </div>
          <p className="mt-4 text-center text-base text-subtle">
            {t.counts.title} - {t.team.founderTitle}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
