import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, Users, Wrench } from "lucide-react";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import SmartImage from "@/components/SmartImage";
import { getShowBySlug, listArtists, listProducts } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { graph, showSchema, videoObjectSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { artistName, productName, showCaption, showTitle } from "@/lib/types";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const show = await getShowBySlug(slug, { publishedOnly: true });
  if (!show || !isLocale(locale)) return { title: "Show not found" };

  const title = showTitle(show, locale);
  return {
    title,
    description: showCaption(show, locale).slice(0, 160) || title,
    alternates: {
      canonical: `/${locale}/shows/${slug}`,
      languages: alternatesFor(`/shows/${slug}`),
    },
  };
}

export default async function ShowPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const show = await getShowBySlug(slug, { publishedOnly: true });
  if (!show) notFound();

  const [allArtists, allProducts] = await Promise.all([listArtists(), listProducts()]);
  const artists = allArtists.filter((artist) => show.artistIds.includes(artist.id));
  const products = allProducts.filter((product) => show.productIds.includes(product.id));

  const t = getDictionary(locale);
  const title = showTitle(show, locale);
  const caption = showCaption(show, locale);

  return (
    <article>
      <JsonLd
        data={graph(
          showSchema(show, artists, locale),
          ...show.videos.map((id) =>
            videoObjectSchema({ id, title: `${title} live` }, title),
          ),
        )}
      />
      <PageHero
        locale={locale}
        t={t}
        image={show.photos[0] || HERO_IMAGES.shows}
        eyebrow={t.shows.eyebrow}
        title={title}
        description={caption || undefined}
        breadcrumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.shows, path: "/shows" },
          { name: title },
        ]}
        size="md"
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-base text-white/80">
          {show.date ? (
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-[#ff6961]" aria-hidden />
              {show.date}
            </span>
          ) : null}
          {show.venue || show.city ? (
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#ff6961]" aria-hidden />
              {[show.venue, show.city].filter(Boolean).join(", ")}
            </span>
          ) : null}
          {show.crowdSize ? (
            <span className="inline-flex items-center gap-2">
              <Users className="h-5 w-5 text-[#ff6961]" aria-hidden />
              {show.crowdSize.toLocaleString("en-IN")}
            </span>
          ) : null}
        </div>
      </PageHero>
      <div className="band-white section">
      <div className="container-x">
        <Link
          href={`/${locale}/shows`}
          className="inline-flex items-center gap-2 text-base font-semibold text-fg hover:text-brand-600"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
          {t.shows.back}
        </Link>

        {show.photos.length > 0 ? (
          <section className="mt-12">
            <div className="overflow-hidden rounded-3xl border border-line">
              <SmartImage
                src={show.photos[0]}
                alt={caption || title}
                label={title}
                priority
                className="h-full w-full object-cover"
                wrapperClassName="aspect-16/9 w-full"
              />
            </div>
            {show.photos.length > 1 ? (
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {show.photos.slice(1).map((photo, index) => (
                  <SmartImage
                    key={photo}
                    src={photo}
                    alt={`${title} ${index + 2}`}
                    className="aspect-square w-full rounded-2xl object-cover"
                    wrapperClassName="aspect-square w-full rounded-2xl"
                  />
                ))}
              </div>
            ) : null}
          </section>
        ) : null}

        {show.videos.length > 0 ? (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold text-fg">{t.shows.videos}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {show.videos.map((id) => (
                <div key={id} className="overflow-hidden rounded-2xl border border-line bg-black">
                  <iframe
                    title={`${title} - ${site.fullName}`}
                    src={`https://www.youtube-nocookie.com/embed/${id}`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="aspect-video w-full"
                  />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {artists.length > 0 ? (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold text-fg">{t.shows.artists}</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {artists.map((artist) => (
                <Link
                  key={artist.id}
                  href={`/${locale}/artists/${artist.slug}`}
                  className="inline-flex items-center gap-3 rounded-full border border-line bg-card px-5 py-3 text-base font-semibold text-fg hover:border-brand-400"
                >
                  {artistName(artist, locale)}
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {show.equipment || products.length > 0 ? (
          <section className="mt-14">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-fg">
              <Wrench className="h-6 w-6 text-brand-600" aria-hidden />
              {t.shows.equipment}
            </h2>
            {show.equipment ? (
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-fg">{show.equipment}</p>
            ) : null}
            {products.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {products.map((product) => (
                  <Link
                    key={product.id}
                    href={`/${locale}/product/${product.slug}`}
                    className="inline-flex items-center gap-3 rounded-full border border-line bg-card px-5 py-3 text-base font-semibold text-fg hover:border-brand-400"
                  >
                    {productName(product, locale)}
                  </Link>
                ))}
              </div>
            ) : null}
          </section>
        ) : null}

        <div className="mt-16 rounded-3xl border border-line bg-surface p-8 text-center">
          <p className="font-display text-2xl font-bold text-fg">{t.artists.ctaTitle}</p>
          <p className="mt-3 text-base text-fg">{t.artists.ctaText}</p>
          <Link href={`/${locale}#order`} className="btn btn-primary mt-6">
            {t.areas.cta}
          </Link>
        </div>
      </div>
      </div>
    </article>
  );
}
