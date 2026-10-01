"use client";

import { useState } from "react";
import Image from "next/image";

type SmartImageProps = {
  src?: string | null;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  label?: string;
  priority?: boolean;
  sizes?: string;
  /** How to render a missing image: a dark stage tile, or plain text for logos. */
  fallback?: "stage" | "text";
};

const DEFAULT_SIZES = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

export default function SmartImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  label,
  priority = false,
  sizes,
  fallback = "stage",
}: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const displayLabel = label ?? alt;
  const showFallback = !src || failedSrc === src;
  const isSvg = typeof src === "string" && src.toLowerCase().endsWith(".svg");

  const wrapperBase = `relative flex items-center justify-center overflow-hidden ${wrapperClassName}`;

  if (showFallback) {
    // Logo rows: show the name as a simple wordmark.
    if (fallback === "text") {
      return (
        <div className={wrapperBase} aria-label={displayLabel} role="img">
          <span className="font-display text-base font-bold tracking-tight whitespace-nowrap text-zinc-500 sm:text-lg">
            {displayLabel}
          </span>
        </div>
      );
    }

    return <StageTile label={displayLabel} className={wrapperBase} />;
  }

  // SVGs are served as-is: the image optimiser does not handle vector sources.
  if (isSvg) {
    return (
      <div className={wrapperBase}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailedSrc(src ?? null)}
          className={className}
        />
      </div>
    );
  }

  return (
    <div className={wrapperBase}>
      <StageTile label={displayLabel} className="absolute inset-0 flex items-center justify-center overflow-hidden" decorative />
      <Image
        ref={(node) => {
          // The image can fail before React hydrates, in which case onError never
          // fires. Detect that here so the placeholder still renders.
          if (node && node.complete && node.naturalWidth === 0 && src) {
            const failed = src;
            queueMicrotask(() => setFailedSrc(failed));
          }
        }}
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? DEFAULT_SIZES}
        priority={priority}
        onError={() => setFailedSrc(src ?? null)}
        className={className}
      />
    </div>
  );
}

/**
 * Dark stage tile with a red glow. Used for missing photos, and rendered
 * underneath real photos so a slow or broken image never leaves a blank box.
 * Small tiles (avatars) show initials; larger ones show a level meter and the
 * label, switched with a container query.
 */
function StageTile({
  label,
  className,
  decorative = false,
}: {
  label: string;
  className: string;
  decorative?: boolean;
}) {
  const short = label.length <= 3;
  const initials = short
    ? label
    : label
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase();

  return (
    <div
      // `isolate` keeps the label inside this layer, so a real photo always paints over it.
      className={`${className} isolate bg-[#0b0b0c] text-white`}
      style={{
        backgroundImage:
          "radial-gradient(70% 60% at 50% 0%, rgb(225 29 42 / 0.55) 0%, transparent 70%), radial-gradient(60% 50% at 50% 110%, rgb(225 29 42 / 0.25) 0%, transparent 70%)",
      }}
      aria-label={decorative ? undefined : label}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
    >
      <div className="phulkari-overlay !opacity-[0.06] ![mask-image:none]" aria-hidden />
      <div className="@container relative z-10 flex h-full w-full items-center justify-center">
        <span className="font-display text-lg font-bold tracking-tight text-white/90 @[7rem]:hidden">
          {initials}
        </span>
        <div className="hidden flex-col items-center gap-3 px-4 text-center @[7rem]:flex">
          {short ? (
            <span className="font-display text-4xl font-bold tracking-tight text-white/90">{label}</span>
          ) : (
            <>
              <span className="flex h-8 items-end gap-1" aria-hidden>
                {[0.45, 0.8, 1, 0.6, 0.9, 0.5, 0.7].map((height, index) => (
                  <span
                    key={index}
                    className="w-1.5 rounded-full bg-gradient-to-t from-[#e11d2a] to-[#ff8a80]"
                    style={{ height: `${height * 100}%` }}
                  />
                ))}
              </span>
              {label ? (
                <span className="line-clamp-2 max-w-[16rem] font-display text-sm font-semibold tracking-tight text-white/75">
                  {label}
                </span>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
