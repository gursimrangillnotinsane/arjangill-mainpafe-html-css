import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n";

const LOCALE_COOKIE = "NEXT_LOCALE";

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const headers = new Headers(request.headers);

  if (pathname.startsWith("/admin")) {
    headers.set("x-locale", "en");
    return NextResponse.next({ request: { headers } });
  }

  const segments = pathname.split("/");
  const first = segments[1] ?? "";
  const hasLocale = (locales as readonly string[]).includes(first);

  if (hasLocale) {
    headers.set("x-locale", first);
    return NextResponse.next({ request: { headers } });
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = (locales as readonly string[]).includes(cookieLocale ?? "")
    ? (cookieLocale as string)
    : defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|assets|uploads|favicon.ico|.*\\..*).*)"],
};
