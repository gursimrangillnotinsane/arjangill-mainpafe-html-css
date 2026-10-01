import Link from "next/link";
import { headers } from "next/headers";
import { Home, MessageCircle, PhoneCall, Search } from "lucide-react";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { site } from "@/lib/site";

export default async function LocaleNotFound() {
  const locale = resolveLocale((await headers()).get("x-locale"));
  const t = getDictionary(locale);

  return (
    <div className="pt-40 pb-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-fg">
            <Search className="h-4 w-4 text-brand-600" aria-hidden />
            404
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">
            {locale === "pa"
              ? "ਇਹ ਪੰਨਾ ਨਹੀਂ ਮਿਲਿਆ"
              : locale === "hi"
                ? "यह पेज नहीं मिला"
                : "This page could not be found"}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-subtle">
            {locale === "pa"
              ? "ਲਿੰਕ ਪੁਰਾਣਾ ਹੋ ਸਕਦਾ ਹੈ। ਤੁਸੀਂ ਹੇਠਾਂ ਦਿੱਤੇ ਬਟਨਾਂ ਨਾਲ ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰ ਸਕਦੇ ਹੋ।"
              : locale === "hi"
                ? "लिंक पुराना हो सकता है। आप नीचे दिए बटनों से हमसे संपर्क कर सकते हैं।"
                : "The link may be out of date. You can still reach us using the buttons below."}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href={`/${locale}`} className="btn btn-primary">
              <Home className="h-5 w-5" aria-hidden />
              {t.nav.home}
            </Link>
            <a
              href={whatsappLink(site.contacts[0].phoneRaw, t.whatsapp.booking)}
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

          <p className="mt-8 text-base text-subtle">
            <Link
              href={`/${locale}/products`}
              className="font-semibold text-brand-600 underline-offset-4 hover:underline"
            >
              {t.products.title}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
