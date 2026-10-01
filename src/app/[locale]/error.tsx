"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, PhoneCall, RotateCcw } from "lucide-react";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { site } from "@/lib/site";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const locale = resolveLocale(pathname.split("/")[1]);
  const t = getDictionary(locale);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="pt-40 pb-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">
            {locale === "pa"
              ? "ਕੁਝ ਗੜਬੜ ਹੋ ਗਈ"
              : locale === "hi"
                ? "कुछ गड़बड़ हो गई"
                : "Something went wrong"}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-subtle">
            {locale === "pa"
              ? "ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਜਾਂ ਸਾਨੂੰ ਕਾਲ ਕਰੋ।"
              : locale === "hi"
                ? "कृपया दोबारा कोशिश करें या हमें कॉल करें।"
                : "Please try again, or call us and we will help you directly."}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <button type="button" onClick={reset} className="btn btn-primary">
              <RotateCcw className="h-5 w-5" aria-hidden />
              {locale === "pa" ? "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼" : locale === "hi" ? "दोबारा कोशिश" : "Try again"}
            </button>
            <a
              href={whatsappLink(site.contacts[0].phoneRaw, t.whatsapp.equipment)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              <MessageCircle className="h-5 w-5 text-emerald-600" aria-hidden />
              {t.actions.whatsapp}
            </a>
            <a href={`tel:${site.contacts[0].phoneRaw}`} className="btn btn-ghost">
              <PhoneCall className="h-5 w-5 text-brand-600" aria-hidden />
              {t.actions.callNow}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
