"use client";

import { useEffect } from "react";
import Script from "next/script";

type PlausibleFn = (event: string, options?: { props?: Record<string, string> }) => void;
type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    plausible?: PlausibleFn;
    gtag?: GtagFn;
  }
}

function track(event: string, props?: Record<string, string>) {
  window.plausible?.(event, props ? { props } : undefined);
  window.gtag?.("event", event, props ?? {});
}

function contextFor(anchor: HTMLAnchorElement) {
  return (
    anchor.closest("[data-track-context]")?.getAttribute("data-track-context") ??
    anchor.closest("section")?.id ??
    "page"
  );
}

export default function Analytics() {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      const context = contextFor(anchor);

      if (href.startsWith("tel:")) {
        track("call_click", { context });
      } else if (href.includes("wa.me") || href.includes("whatsapp")) {
        track("whatsapp_click", { context });
      } else if (href.endsWith(".vcf")) {
        track("vcf_download", { context });
      } else if (href.includes("google.com/maps")) {
        track("directions_click", { context });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {plausibleDomain ? (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      ) : null}

      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
          </Script>
        </>
      ) : null}
    </>
  );
}
