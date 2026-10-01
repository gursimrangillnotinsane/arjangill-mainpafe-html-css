import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Inter, Noto_Sans_Devanagari, Noto_Sans_Gurmukhi } from "next/font/google";
import Analytics from "@/components/Analytics";
import { localeHtmlLang, resolveLocale } from "@/lib/i18n";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const gurmukhi = Noto_Sans_Gurmukhi({
  variable: "--font-noto-gurmukhi",
  subsets: ["gurmukhi", "latin"],
  display: "swap",
});
const devanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} | Best DJ & Live Sound in Punjab`,
    template: `%s | ${site.fullName}`,
  },
  description: site.description,
  keywords: [
    "Arjan Gill Sounds",
    "live sound Punjab",
    "ਡੀਜੇ ਸਾਊਂਡ ਖਮਾਣੋਂ",
    "डीजे साउंड पंजाब",
    "DJ equipment Khamanon",
    "amplifiers",
    "mixers",
    "sound system installation",
  ],
  applicationName: site.fullName,
  openGraph: {
    title: site.fullName,
    description: site.description,
    url: site.url,
    siteName: site.fullName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.fullName,
    description: site.description,
  },
  manifest: "/manifest.webmanifest",
  ...(process.env.SITE_NOINDEX === "1" && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = resolveLocale((await headers()).get("x-locale"));
  const fontClass =
    locale === "hi" ? "font-devanagari" : locale === "pa" ? "font-gurmukhi" : "font-sans";

  return (
    <html
      lang={localeHtmlLang[locale]}
      // Next 16 keeps smooth scrolling during navigation unless told otherwise;
      // this makes every page open at the top instantly.
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${gurmukhi.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className={`${fontClass} flex min-h-full flex-col bg-bg`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
