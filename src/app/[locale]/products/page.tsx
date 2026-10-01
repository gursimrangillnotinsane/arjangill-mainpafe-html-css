import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import Products from "@/components/sections/Products";
import { listProducts, productShowCounts } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { graph, itemListSchema, localePath } from "@/lib/schema";
import { productName } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: t.products.title,
    description: t.products.subtitle,
    alternates: {
      canonical: `/${locale}/products`,
      languages: alternatesFor("/products"),
    },
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale = raw;
  const t = getDictionary(locale);
  const [products, showCounts] = await Promise.all([listProducts(), productShowCounts()]);

  return (
    <>
      <JsonLd
        data={graph(
          itemListSchema(
            products.map((product) => ({
              name: productName(product, locale),
              url: localePath(locale, `/product/${product.slug}`),
            })),
            t.products.title,
          ),
        )}
      />
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.products}
        eyebrow={t.products.eyebrow}
        title={t.products.title}
        description={t.products.subtitle}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: t.nav.products }]}
      />
      <Products products={products} locale={locale} t={t} showCounts={showCounts} />
    </>
  );
}
