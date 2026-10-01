import { getProductBySlug } from "@/lib/cms";
import { getDictionary, isLocale } from "@/lib/i18n";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";
import { productName } from "@/lib/types";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

type Params = Promise<{ locale: string; slug: string }>;

export default async function ProductOgImage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const safeLocale = isLocale(locale) ? locale : "en";
  const t = getDictionary(safeLocale);
  const product = await getProductBySlug(slug);

  if (!product) {
    return renderOgCard({
      eyebrow: t.products.eyebrow,
      title: t.products.title,
      subtitle: t.products.subtitle,
    });
  }

  const name = productName(product, safeLocale);
  return renderOgCard({
    eyebrow: t.products.eyebrow,
    title: name,
    subtitle: product.company || t.products.subtitle,
    badge: product.price || t.products.callForPrice,
  });
}
