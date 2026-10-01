"use client";

import { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SmartImage from "@/components/SmartImage";

export type LightboxItem = {
  src: string;
  title?: string;
  label?: string;
};

type LightboxProps = {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export default function Lightbox({ items, index, onClose, onIndexChange }: LightboxProps) {
  const item = items[index];

  const goPrev = useCallback(() => {
    onIndexChange((index - 1 + items.length) % items.length);
  }, [index, items.length, onIndexChange]);

  const goNext = useCallback(() => {
    onIndexChange((index + 1) % items.length);
  }, [index, items.length, onIndexChange]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [goNext, goPrev, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.title ?? "Image preview"}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-fg/10 bg-fg/5 text-fg/80 transition-colors hover:text-fg"
      >
        <X className="h-5 w-5" />
      </button>

      {items.length > 1 ? (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goPrev();
            }}
            aria-label="Previous"
            className="absolute left-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-fg/10 bg-fg/5 text-fg/80 transition-colors hover:text-fg sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              goNext();
            }}
            aria-label="Next"
            className="absolute right-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-fg/10 bg-fg/5 text-fg/80 transition-colors hover:text-fg sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      ) : null}

      <div
        className="flex max-h-[85vh] w-full max-w-5xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="w-full overflow-hidden rounded-2xl border border-fg/10">
          <SmartImage
            src={item.src}
            alt={item.title ?? item.label ?? "Gallery image"}
            label={item.title ?? item.label}
            priority
            className="max-h-[75vh] w-full object-contain"
            wrapperClassName="h-[60vh] w-full"
          />
        </div>
        {item.title ? (
          <p className="mt-4 text-sm font-medium tracking-wide text-fg/70">{item.title}</p>
        ) : null}
      </div>
    </div>
  );
}
