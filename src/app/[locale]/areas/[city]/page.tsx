import { permanentRedirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";

/**
 * The old per-city pages were near-identical doorways. Until there is genuine,
 * city-specific content (shows, venues, local testimonials) they all redirect to
 * the single honest "Areas we serve" page.
 */
export default async function AreaCityPage({
  params,
}: {
  params: Promise<{ locale: string; city: string }>;
}) {
  const { locale } = await params;
  permanentRedirect(`/${isLocale(locale) ? locale : "pa"}/areas`);
}
