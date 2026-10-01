import { openingHours, site } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import type { Artist, ArtistEvent, Package, Post, Product, Show } from "@/lib/types";
import {
  artistName,
  artistRole,
  packageDescription,
  packageTitle,
  postExcerpt,
  postTitle,
  productDescription,
  productName,
  showCaption,
  showTitle,
} from "@/lib/types";

export type JsonLdNode = Record<string, unknown>;

export const ORG_ID = `${site.url}/#organization`;
export const LOCALBUSINESS_ID = `${site.url}/#localbusiness`;
export const WEBSITE_ID = `${site.url}/#website`;

export function absolute(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function localePath(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${site.url}/${locale}${clean}`;
}

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function toTime(minutes: number) {
  const hours = Math.floor(minutes / 60)
    .toString()
    .padStart(2, "0");
  const mins = (minutes % 60).toString().padStart(2, "0");
  return `${hours}:${mins}`;
}

export function organizationSchema(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.fullName,
    alternateName: site.name,
    url: site.url,
    slogan: site.slogan,
    description: site.description,
    logo: {
      "@type": "ImageObject",
      url: absolute(site.logo),
    },
    image: `${site.url}/opengraph-image`,
    foundingDate: String(site.founded),
    founder: {
      "@type": "Person",
      name: site.founder,
    },
    knowsLanguage: site.knowsLanguage,
    areaServed: site.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
    sameAs: site.socials
      .filter((social) => social.icon !== "mail" && social.icon !== "whatsapp")
      .map((social) => social.href),
    contactPoint: site.contacts.map((contact) => ({
      "@type": "ContactPoint",
      telephone: contact.phoneRaw,
      contactType: contact.role,
      areaServed: "IN",
      availableLanguage: ["pa", "hi", "en"],
    })),
  };
}

export function localBusinessSchema(): JsonLdNode {
  return {
    "@type": ["ElectronicsStore", "LocalBusiness"],
    "@id": LOCALBUSINESS_ID,
    name: site.fullName,
    url: `${site.url}/`,
    parentOrganization: { "@id": ORG_ID },
    image: `${site.url}/opengraph-image`,
    logo: absolute(site.logo),
    description: site.description,
    telephone: site.contacts.map((contact) => contact.phoneRaw),
    email: site.email,
    priceRange: "₹₹",
    currenciesAccepted: site.currenciesAccepted,
    paymentAccepted: site.paymentAccepted,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sco No.3,4, Back Side Bus Stand, Arjan Gill Market",
      addressLocality: "Khamanon",
      addressRegion: "Punjab",
      postalCode: "141801",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.816304,
      longitude: 76.340089,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      "Arjan Gill Sounds and Light, Khamanon, Punjab 141801",
    )}`,
    openingHoursSpecification: openingHours.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_NAMES[entry.day],
      opens: toTime(entry.open),
      closes: toTime(entry.close),
    })),
  };
}

export function websiteSchema(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: site.fullName,
    inLanguage: ["pa", "hi", "en"],
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/en/products?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
  locale: Locale,
): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: localePath(locale, item.path),
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function productSchema(product: Product, locale: Locale): JsonLdNode {
  const name = productName(product, locale);
  const description = productDescription(product, locale) || name;
  const url = localePath(locale, `/product/${product.slug || product.id}`);
  const images = product.images.filter(Boolean).map(absolute);

  const offers: JsonLdNode = {
    "@type": product.priceMin ? "AggregateOffer" : "Offer",
    url,
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
    seller: { "@id": ORG_ID },
    ...(product.priceMin ? { lowPrice: product.priceMin } : {}),
  };

  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name,
    description,
    sku: product.slug || String(product.id),
    category: product.category,
    image: images.length > 0 ? images : [`${site.url}/opengraph-image`],
    brand: {
      "@type": "Brand",
      name: product.company || site.name,
    },
    offers,
  };
}

export function itemListSchema(
  items: { name: string; url: string }[],
  name: string,
): JsonLdNode {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

export function serviceSchema(
  service: { title: string; description: string },
  locale: Locale,
): JsonLdNode {
  return {
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.title,
    provider: { "@id": ORG_ID },
    areaServed: site.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
    availableLanguage: site.knowsLanguage,
    url: localePath(locale, "/services"),
  };
}

export function offerCatalogSchema(packages: Package[], locale: Locale): JsonLdNode {
  return {
    "@type": "OfferCatalog",
    name: "Sound packages",
    itemListElement: packages.map((pkg) => ({
      "@type": "Offer",
      name: packageTitle(pkg, locale),
      description: packageDescription(pkg, locale),
      priceCurrency: "INR",
      ...(pkg.priceMin ? { price: pkg.priceMin } : {}),
      availability: "https://schema.org/InStock",
      seller: { "@id": ORG_ID },
    })),
  };
}

export function personSchema(artist: Artist, locale: Locale): JsonLdNode {
  const name = artistName(artist, locale);
  const url = localePath(locale, `/artists/${artist.slug}`);
  const events = artist.events
    .map((event) => musicEventSchema(event, artist, locale))
    .filter(Boolean);

  return {
    "@type": "Person",
    "@id": `${url}#person`,
    name: artist.name,
    alternateName: name,
    jobTitle: artistRole(artist, locale) || "Punjabi singer",
    image: artist.image ? absolute(artist.image) : undefined,
    url,
    sameAs: artist.sameAs ?? [],
    subjectOf: events.length > 0 ? events : undefined,
  };
}

export function musicEventSchema(
  event: ArtistEvent,
  artist: Artist,
  locale: Locale,
): JsonLdNode | null {
  if (!event.title) return null;
  return {
    "@type": "MusicEvent",
    name: event.title,
    startDate: /^\d{4}$/.test(event.year) ? event.year : undefined,
    location: event.place ? { "@type": "Place", name: event.place } : undefined,
    performer: { "@id": `${localePath(locale, `/artists/${artist.slug}`)}#person` },
    organizer: { "@id": ORG_ID },
  };
}

export function showSchema(show: Show, artists: Artist[], locale: Locale): JsonLdNode {
  const url = localePath(locale, `/shows/${show.slug}`);
  const place = [show.venue, show.city].filter(Boolean).join(", ");

  return {
    "@type": "MusicEvent",
    "@id": `${url}#event`,
    name: showTitle(show, locale),
    description: showCaption(show, locale) || undefined,
    startDate: show.date || undefined,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: show.photos.filter(Boolean).map(absolute),
    location: place ? { "@type": "Place", name: place, address: show.city || undefined } : undefined,
    performer: artists.map((artist) => ({
      "@id": `${localePath(locale, `/artists/${artist.slug}`)}#person`,
    })),
    organizer: { "@id": ORG_ID },
    ...(show.crowdSize ? { maximumAttendeeCapacity: show.crowdSize } : {}),
  };
}

export function videoObjectSchema(
  video: { id: string; title: string; uploadDate?: string },
  name: string,
): JsonLdNode {
  return {
    "@type": "VideoObject",
    name: video.title || `${name} live`,
    description: `${video.title || name} - live sound by ${site.fullName}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`,
    uploadDate: video.uploadDate,
    contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
    publisher: { "@id": ORG_ID },
  };
}

export function articleSchema(post: Post, locale: Locale): JsonLdNode {
  const url = localePath(locale, `/blog/${post.slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: postTitle(post, locale),
    description: postExcerpt(post, locale),
    image: post.coverImage ? absolute(post.coverImage) : `${site.url}/opengraph-image`,
    datePublished: post.createdAt.replace(" ", "T") + "Z",
    dateModified: post.updatedAt.replace(" ", "T") + "Z",
    inLanguage: locale,
    mainEntityOfPage: url,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function graph(...nodes: (JsonLdNode | null | undefined)[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  };
}
