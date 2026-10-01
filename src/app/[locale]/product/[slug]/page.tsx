import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import ProductShows from "@/components/ProductShows";
import { notFound, permanentRedirect } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ProductDetail from "@/components/ProductDetail";
import { getProduct, getProductBySlug, listShows } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { sanitizeHtml } from "@/lib/sanitize";
import { graph, productSchema } from "@/lib/schema";
import { productDescription, productName } from "@/lib/types";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; slug: string }>;

async function resolveProduct(slug: string) {
  const direct = await getProductBySlug(slug);
  if (direct) return { product: direct, legacyId: false };

  // Legacy links use the numeric id (/product/17). Resolve them and 301 to the slug.
  if (/^\d+$/.test(slug)) {
    const byId = await getProduct(Number.parseInt(slug, 10));
    if (byId) return { product: byId, legacyId: true };
  }

  return { product: null, legacyId: false };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const { product } = await resolveProduct(slug);
  if (!product || !isLocale(locale)) return { title: "Product not found" };

  const name = productName(product, locale);
  return {
    title: name,
    description: productDescription(product, locale) || name,
    alternates: {
      canonical: `/${locale}/product/${product.slug}`,
      languages: alternatesFor(`/product/${product.slug}`),
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const { product, legacyId } = await resolveProduct(slug);
  if (!product) notFound();
  if (legacyId) permanentRedirect(`/${locale}/product/${product.slug}`);

  const safeProduct = { ...product, specification: sanitizeHtml(product.specification) };
  const t = getDictionary(locale);
  const usedAt = (await listShows({ publishedOnly: true })).filter((show) =>
    show.productIds.includes(product.id),
  );

  return (
    <>
      <JsonLd data={graph(productSchema(safeProduct, locale))} />
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.products}
        eyebrow={t.products.categories[safeProduct.category]}
        title={productName(safeProduct, locale)}
        description={productDescription(safeProduct, locale) || safeProduct.price || t.products.callForPrice}
        breadcrumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.products, path: "/products" },
          { name: productName(safeProduct, locale) },
        ]}
        size="md"
      />
      <ProductDetail product={safeProduct} locale={locale} t={t}>
        <ProductShows shows={usedAt} locale={locale} t={t} />
      </ProductDetail>
    </>
  );
}
