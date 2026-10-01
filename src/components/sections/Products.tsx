"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, AudioLines, ChevronRight, Expand } from "lucide-react";
import Lightbox from "@/components/Lightbox";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import SmartImage from "@/components/SmartImage";
import type { Dictionary, Locale } from "@/lib/i18n";
import {
  productCategories,
  productName,
  type Product,
  type ProductCategory,
} from "@/lib/types";

type Budget = "all" | "under" | "mid" | "high";

export default function Products({
  products,
  locale,
  t,
  compact = false,
  showCounts = {},
}: {
  products: Product[];
  locale: Locale;
  t: Dictionary;
  compact?: boolean;
  /** Product id -> number of published shows it was used at. */
  showCounts?: Record<number, number>;
}) {
  const [filter, setFilter] = useState<ProductCategory | "all">("all");
  const [budget, setBudget] = useState<Budget>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const hasPrices = products.some((product) => product.priceMin !== null);

  const budgetOptions: { value: Budget; label: string }[] = [
    { value: "all", label: t.products.budgetAll },
    { value: "under", label: t.products.budgetUnder },
    { value: "mid", label: t.products.budgetMid },
    { value: "high", label: t.products.budgetHigh },
  ];

  const filtered = useMemo(() => {
    return products.filter((product) => {
      if (filter !== "all" && product.category !== filter) return false;
      if (budget === "all") return true;
      if (product.priceMin === null) return false;
      if (budget === "under") return product.priceMin < 25000;
      if (budget === "mid") return product.priceMin >= 25000 && product.priceMin < 75000;
      return product.priceMin >= 75000;
    });
  }, [products, filter, budget]);

  const lightboxItems = useMemo(
    () =>
      filtered.map((product) => ({
        src: product.images[0] ?? "",
        title: productName(product, locale),
      })),
    [filtered, locale],
  );

  return (
    <section id="products" className="band-white section scroll-mt-20">
      <div className="container-x">
        {compact ? (
          <SectionTitle
            eyebrow={t.products.eyebrow}
            title={t.products.title}
            description={t.products.subtitle}
          />
        ) : null}

        {!compact ? (
        <Reveal className="mt-10 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {productCategories.map((category) => {
              const active = filter === category.value;
              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setFilter(category.value)}
                  className={`min-h-12 rounded-full border-2 px-5 py-2 text-base font-semibold transition-colors ${
                    active
                      ? "border-brand-400 bg-brand-50 text-brand-400"
                      : "border-line bg-card text-fg hover:border-brand-400"
                  }`}
                >
                  {category.value === "all"
                    ? t.products.filterAll
                    : t.products.categories[category.value]}
                </button>
              );
            })}
          </div>

          {hasPrices ? (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-base font-semibold text-fg">{t.products.budget}:</span>
            {budgetOptions.map((option) => {
              const active = budget === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setBudget(option.value)}
                  className={`min-h-12 rounded-full border-2 px-5 py-2 text-base font-semibold transition-colors ${
                    active
                      ? "border-brand-400 bg-brand-50 text-brand-400"
                      : "border-line bg-card text-fg hover:border-brand-400"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          ) : null}
        </Reveal>
        ) : null}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, index) => {
            const name = productName(product, locale);
            return (
              <Reveal key={product.id} delay={(index % 3) * 60}>
                <article className="card card-hover flex h-full flex-col overflow-hidden">
                  <div className="relative overflow-hidden">
                    <Link href={`/${locale}/product/${product.slug}`} aria-label={name}>
                      <SmartImage
                        src={product.images[0]}
                        alt={name}
                        label={name}
                        className="h-full w-full object-cover"
                        wrapperClassName="aspect-4/3 w-full"
                      />
                    </Link>
                    <span className="absolute left-4 top-4 rounded-full bg-bg/80 px-3 py-1 text-xs font-medium text-subtle backdrop-blur">
                      {t.products.categories[product.category]}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`${t.actions.viewDetails}: ${name}`}
                      className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-bg/80 text-fg backdrop-blur transition-colors hover:bg-bg"
                    >
                      <Expand className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-fg">{name}</h3>
                    <p className="mt-1 text-base text-subtle">
                      {product.price || t.products.callForPrice}
                    </p>
                    {showCounts[product.id] ? (
                      <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
                        <AudioLines className="h-3.5 w-3.5" aria-hidden />
                        {t.products.usedAtBadge.replace("{count}", String(showCounts[product.id]))}
                      </p>
                    ) : null}
                    <Link
                      href={`/${locale}/product/${product.slug}`}
                      className="link-more mt-auto pt-4 after:absolute after:inset-0 after:content-['']"
                    >
                      {t.actions.viewDetails}
                      <ChevronRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <p className="mt-12 text-center text-lg text-fg">{t.products.noProducts}</p>
        ) : null}

        {compact ? (
          <div className="mt-10 flex justify-center">
            <Link href={`/${locale}/products`} className="btn btn-ghost">
              {t.actions.viewAll}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </div>
        ) : null}
      </div>

      {lightboxIndex !== null ? (
        <Lightbox
          items={lightboxItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      ) : null}
    </section>
  );
}
