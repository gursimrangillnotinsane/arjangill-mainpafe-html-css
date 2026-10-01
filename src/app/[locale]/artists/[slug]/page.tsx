import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import ArtistCalendar from "@/components/ArtistCalendar";
import ArtistCta from "@/components/ArtistCta";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import ListenButton from "@/components/ListenButton";
import ShowCard from "@/components/ShowCard";
import SmartImage from "@/components/SmartImage";
import { buildHistory, formatHistoryTag } from "@/lib/artist-history";
import { getArtistBySlug, listShows } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { graph, personSchema, videoObjectSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { artistBio, artistName, artistRole } from "@/lib/types";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const artist = await getArtistBySlug(slug, { publishedOnly: true });
  if (!artist || !isLocale(locale)) return { title: "Not found" };

  const name = artistName(artist, locale);
  const t = getDictionary(locale);
  const description =
    artist.metaDescription ||
    artistBio(artist, locale).slice(0, 160) ||
    `${name} - ${t.artists.subtitle}`;
  const ogImage = artist.ogImage || artist.image;

  return {
    title: artist.metaTitle || `${name} - ${t.artists.eyebrow}`,
    description,
    alternates: {
      canonical: `/${locale}/artists/${slug}`,
      languages: alternatesFor(`/artists/${slug}`),
    },
    openGraph: ogImage ? { images: [ogImage] } : undefined,
  };
}

export default async function ArtistPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const artist = await getArtistBySlug(slug, { publishedOnly: true });
  if (!artist) notFound();

  const t = getDictionary(locale);
  const name = artistName(artist, locale);
  const role = artistRole(artist, locale);
  const bio = artistBio(artist, locale);
  const shows = await listShows({ artistId: artist.id, publishedOnly: true });
  const datedShows = shows.filter((show) => show.date);
  const history = buildHistory(artist.events, shows);
  const useCalendar = datedShows.length >= 3;

  return (
    <article>
      <JsonLd
        data={graph(
          personSchema(artist, locale),
          ...artist.videos.map((id) => videoObjectSchema({ id, title: `${name} live` }, name)),
        )}
      />
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.artists}
        eyebrow={t.artists.eyebrow}
        title={name}
        description={role || undefined}
        breadcrumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.artists, path: "/artists" },
          { name },
        ]}
        size="md"
      />
      <div className="band-white section">
      <div className="container-x">
        <Link
          href={`/${locale}/artists`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-fg hover:text-brand-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {t.artists.back}
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[22rem_1fr]">
          <div className="overflow-hidden rounded-3xl border border-line">
            <SmartImage
              src={artist.image}
              alt={name}
              label={name}
              priority
              className="aspect-square w-full object-cover"
              wrapperClassName="aspect-square w-full"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase text-brand-600">{t.artists.eyebrow}</p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">
              {name}
            </h2>
            {role ? <p className="mt-2 text-lg text-subtle">{role}</p> : null}
            <div className="mt-5">
              <ListenButton
                text={[name, role, bio].filter(Boolean).join(". ")}
                label={t.actions.listen}
                locale={locale}
              />
            </div>
            {bio ? (
              <div className="mt-6 space-y-4 leading-relaxed text-fg">
                {bio.split(/\n{2,}/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {artist.bookable ? (
                <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-300">
                  {t.actions.bookNow}
                </span>
              ) : null}
              {artist.genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full border border-line bg-surface px-3 py-1 text-sm font-semibold text-subtle"
                >
                  {genre}
                </span>
              ))}
              {artist.budgetBand ? (
                <span className="rounded-full border border-line bg-surface px-3 py-1 text-sm font-semibold text-subtle">
                  {artist.budgetBand}
                </span>
              ) : null}
              {artist.firstWorkedYear ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-sm font-semibold text-subtle">
                  <CalendarDays className="h-4 w-4 text-brand-400" aria-hidden />
                  {artist.firstWorkedYear}
                </span>
              ) : null}
            </div>

            {artist.sameAs.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {artist.sameAs.map((link) => {
                  let host = link;
                  try {
                    host = new URL(link).hostname.replace(/^www\./, "");
                  } catch {
                    // Keep the raw value if it is not a full URL.
                  }
                  return (
                    <a
                      key={link}
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-brand-400 underline-offset-4 hover:underline"
                    >
                      {host}
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>

        {artist.videos.length > 0 ? (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-fg">{t.artists.videos}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {artist.videos.map((id) => (
                <div key={id} className="overflow-hidden rounded-2xl border border-line bg-black">
                  <iframe
                    title={`${name} - ${site.fullName}`}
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

        {artist.photos.length > 0 ? (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-fg">{t.artists.photos}</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {artist.photos.map((photo, index) => (
                <SmartImage
                  key={photo}
                  src={photo}
                  alt={`${name} - ${site.fullName} ${index + 1}`}
                  className="aspect-square w-full rounded-2xl object-cover"
                  wrapperClassName="aspect-square w-full rounded-2xl"
                />
              ))}
            </div>
          </section>
        ) : null}

        {useCalendar ? (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-fg">
              {t.shows.byArtist} {name}
            </h2>
            <div className="mt-6 grid gap-8 lg:grid-cols-[26rem_1fr] lg:items-start">
              <ArtistCalendar shows={datedShows} locale={locale} t={t} />
              <div className="grid gap-6 sm:grid-cols-2">
                {shows.map((show) => (
                  <ShowCard key={show.id} show={show} locale={locale} t={t} />
                ))}
              </div>
            </div>
          </section>
        ) : history.length > 0 ? (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-fg">
              {t.calendar.history}
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {history.slice(0, 16).map((entry, index) =>
                entry.slug ? (
                  <Link
                    key={`${entry.title}-${index}`}
                    href={`/${locale}/shows/${entry.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-base font-semibold text-fg transition-colors hover:border-brand-400"
                  >
                    <MapPin className="h-4 w-4 text-brand-400" aria-hidden />
                    {formatHistoryTag(t.calendar.tagTemplate, entry)}
                  </Link>
                ) : (
                  <span
                    key={`${entry.title}-${index}`}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-base font-semibold text-fg"
                  >
                    <MapPin className="h-4 w-4 text-brand-400" aria-hidden />
                    {formatHistoryTag(t.calendar.tagTemplate, entry)}
                  </span>
                ),
              )}
            </div>
          </section>
        ) : null}

        <ArtistCta locale={locale} t={t} />
      </div>
      </div>
    </article>
  );
}
