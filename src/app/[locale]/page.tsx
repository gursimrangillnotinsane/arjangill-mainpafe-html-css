import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/sections/Hero";
import Ribbon from "@/components/Ribbon";
import Artists from "@/components/sections/Artists";
import About from "@/components/sections/About";
import Clients from "@/components/sections/Clients";
import Services from "@/components/sections/Services";
import Products from "@/components/sections/Products";
import Packages from "@/components/sections/Packages";
import Features from "@/components/sections/Features";
import Counts from "@/components/sections/Counts";
import Testimonials from "@/components/sections/Testimonials";
import Youtube from "@/components/sections/Youtube";
import InstagramFeed from "@/components/sections/InstagramFeed";
import Team from "@/components/sections/Team";
import OrderForm from "@/components/OrderForm";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import BlogTeaser from "@/components/sections/BlogTeaser";
import SectionTitle from "@/components/SectionTitle";
import { listArtists, listPackages, listPosts, listProducts, productShowCounts } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import {
  faqSchema,
  graph,
  itemListSchema,
  localePath,
  offerCatalogSchema,
  serviceSchema,
} from "@/lib/schema";
import { productName } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: `${t.hero.headline}`,
    description: t.hero.description,
    alternates: {
      canonical: `/${locale}`,
      languages: alternatesFor("/"),
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale = raw;
  const t = getDictionary(locale);

  const [allProducts, packages, allPosts, artists, showCounts] = await Promise.all([
    listProducts(),
    listPackages(),
    listPosts({ publishedOnly: true }),
    listArtists({ publishedOnly: true }),
    productShowCounts(),
  ]);
  const featured = allProducts.filter((product) => product.featured);
  const homeProducts = [...featured, ...allProducts.filter((product) => !product.featured)].slice(
    0,
    6,
  );
  const posts = allPosts.slice(0, 3);

  return (
    <>
      <JsonLd
        data={graph(
          faqSchema(t.faq.items),
          offerCatalogSchema(packages, locale),
          itemListSchema(
            homeProducts.map((product) => ({
              name: productName(product, locale),
              url: localePath(locale, `/product/${product.slug}`),
            })),
            t.products.title,
          ),
          ...t.services.items.map((service) => serviceSchema(service, locale)),
        )}
      />
      <Hero locale={locale} t={t} />
      <Ribbon locale={locale} t={t} />
      <About locale={locale} t={t} />
      <Clients t={t} />
      <Artists artists={artists} locale={locale} t={t} />
      <Services locale={locale} t={t} />
      <Products products={homeProducts} locale={locale} t={t} compact showCounts={showCounts} />
      <Packages packages={packages} locale={locale} t={t} />
      <Features t={t} />
      <Counts t={t} />
      <Testimonials t={t} />
      <Youtube t={t} />
      <InstagramFeed t={t} />
      <Team t={t} />

      <section id="order" className="band-rose section scroll-mt-20">
        <div className="container-x">
          <SectionTitle eyebrow={t.form.title} title={t.form.subtitle} />
          <div className="mx-auto mt-12 max-w-3xl">
            <OrderForm locale={locale} t={t} />
          </div>
        </div>
      </section>

      <Faq t={t} />
      <Contact t={t} />
      <BlogTeaser posts={posts} locale={locale} t={t} />
    </>
  );
}
