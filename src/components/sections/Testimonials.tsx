"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import SmartImage from "@/components/SmartImage";
import type { Dictionary } from "@/lib/i18n";
import { googleReviews, testimonials } from "@/lib/site";

export default function Testimonials({ t }: { t: Dictionary }) {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const go = (direction: number) => {
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <section id="reviews" className="band-grey section scroll-mt-20">
      <div className="container-x">
        <SectionTitle
          eyebrow={t.reviews.eyebrow}
          title={t.reviews.title}
          description={t.testimonials.subtitle}
        />

        {googleReviews.rating ? (
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-2 rounded-2xl border border-line bg-card p-6 text-center">
            <span className="flex items-center gap-1 text-brand-600">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="h-6 w-6 fill-current" aria-hidden />
              ))}
            </span>
            <p className="text-lg font-semibold text-fg">
              {googleReviews.rating} / 5
              {googleReviews.count ? ` (${googleReviews.count} reviews)` : ""}
            </p>
            <a
              href={googleReviews.url}
              target="_blank"
              rel="noreferrer"
              className="text-base font-semibold text-brand-600 hover:underline"
            >
              {t.actions.seeAllReviews}
            </a>
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-line bg-card p-6 text-center">
            <a
              href={googleReviews.url}
              target="_blank"
              rel="noreferrer"
              className="text-base font-semibold text-brand-600 hover:underline"
            >
              {t.reviews.noRating}
            </a>
          </div>
        )}

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="card relative overflow-hidden p-8 sm:p-10">
            <span
              className="pointer-events-none absolute -top-6 right-6 font-display text-[9rem] leading-none font-bold text-brand-500/15 select-none"
              aria-hidden
            >
              &ldquo;
            </span>
            <span className="mb-5 block h-1 w-12 rounded-full bg-gradient-to-r from-[#e11d2a] to-[#ff6961]" aria-hidden />
            <p className="relative font-display text-xl leading-relaxed text-fg sm:text-2xl">
              {active.quote}
            </p>
            <div className="mt-8 flex items-center gap-4">
              <span className="inline-flex h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line">
                <SmartImage
                  src={active.image}
                  alt={active.name}
                  label={active.name}
                  className="h-full w-full object-cover"
                  wrapperClassName="h-full w-full"
                />
              </span>
              <span>
                <span className="block text-lg font-semibold text-fg">{active.name}</span>
                {active.role ? (
                  <span className="block text-base text-subtle">{active.role}</span>
                ) : null}
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-line bg-card text-fg hover:border-brand-400"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <span className="text-base font-semibold text-fg">
              {index + 1} / {testimonials.length}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-line bg-card text-fg hover:border-brand-400"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
