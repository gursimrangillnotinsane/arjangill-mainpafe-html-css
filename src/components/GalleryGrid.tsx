"use client";

import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import Lightbox from "@/components/Lightbox";
import SmartImage from "@/components/SmartImage";
import type { Dictionary, Locale } from "@/lib/i18n";
import {
  galleryCaption,
  galleryCategoryName,
  type GalleryCategoryInfo,
  type GalleryItem,
} from "@/lib/types";

/**
 * Photo wall with category filters. Categories are managed in the admin; only
 * those that have photos are shown as filters.
 */
export default function GalleryGrid({
  items,
  categories,
  locale,
  t,
}: {
  items: GalleryItem[];
  categories: GalleryCategoryInfo[];
  locale: Locale;
  t: Dictionary;
}) {
  const [filter, setFilter] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const used = useMemo(
    () => categories.filter((category) => items.some((item) => item.category === category.slug)),
    [categories, items],
  );
  const nameOf = useMemo(() => {
    const map = new Map(categories.map((category) => [category.slug, galleryCategoryName(category, locale)]));
    return (slug: string) => map.get(slug) ?? "";
  }, [categories, locale]);

  const filtered = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.category === filter)),
    [filter, items],
  );

  const lightboxItems = useMemo(
    () =>
      filtered.map((item) => ({
        src: item.image,
        title: galleryCaption(item, locale) || nameOf(item.category) || t.nav.photos,
      })),
    [filtered, locale, nameOf, t.nav.photos],
  );

  const chips = [{ slug: "all", label: t.products.filterAll, count: items.length }].concat(
    used.map((category) => ({
      slug: category.slug,
      label: galleryCategoryName(category, locale),
      count: items.filter((item) => item.category === category.slug).length,
    })),
  );

  return (
    <div>
      {used.length > 1 ? (
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {chips.map((chip) => {
            const active = filter === chip.slug;
            return (
              <button
                key={chip.slug}
                type="button"
                onClick={() => setFilter(chip.slug)}
                aria-pressed={active}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-base font-semibold transition-colors ${
                  active ? "bg-brand-600 text-white" : "bg-surface text-fg hover:bg-surface-strong"
                }`}
              >
                {chip.label}
                <span className={`text-sm tabular-nums ${active ? "text-white/70" : "text-subtle"}`}>
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <p className="mt-12 text-center text-lg text-subtle">{t.photos.subtitle}</p>
      ) : (
        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {filtered.map((item, index) => {
            const caption = galleryCaption(item, locale);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-3xl bg-surface"
                aria-label={caption || nameOf(item.category) || t.nav.photos}
              >
                <SmartImage
                  src={item.image}
                  alt={caption || nameOf(item.category) || t.nav.photos}
                  label={nameOf(item.category) || t.nav.photos}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  wrapperClassName={`w-full ${index % 5 === 0 ? "aspect-[4/5]" : index % 3 === 0 ? "aspect-square" : "aspect-4/3"}`}
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 pt-12 pb-4 text-left text-white opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold tracking-wide text-[#ff8a80] uppercase">
                      {nameOf(item.category)}
                    </span>
                    {caption ? <span className="mt-0.5 block truncate text-base font-semibold">{caption}</span> : null}
                  </span>
                  <Expand className="h-5 w-5 shrink-0" aria-hidden />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {lightboxIndex !== null ? (
        <Lightbox
          items={lightboxItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      ) : null}
    </div>
  );
}
