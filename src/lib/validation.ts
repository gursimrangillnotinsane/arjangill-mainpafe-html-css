import "server-only";

import { PRODUCT_CATEGORIES } from "@/lib/db";
import { normalizePhoneInput } from "@/lib/phone";
import { servicePages } from "@/lib/services";
import type { ArtistEvent, GalleryCategory, LeadStatus, ProductCategory } from "@/lib/types";

const SERVICE_SLUGS = new Set(servicePages.map((service) => service.slug));

function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string" && item.length > 0)
    : [];
}

function asNumberArray(value: unknown): number[] {
  return Array.isArray(value)
    ? value
        .map((item) => (typeof item === "number" ? item : Number.parseInt(String(item), 10)))
        .filter((item) => Number.isFinite(item))
    : [];
}

function asNumberOrNull(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return Math.round(value);
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number.parseInt(value.replace(/[^\d]/g, ""), 10);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

export type ProductPayload = {
  name: string;
  namePa: string;
  nameHi: string;
  category: ProductCategory;
  company: string;
  model: string;
  power: string;
  price: string;
  priceMin: number | null;
  description: string;
  descriptionPa: string;
  descriptionHi: string;
  specification: string;
  images: string[];
  featured: boolean;
  sortOrder: number;
};

export function parseProductInput(body: unknown): ProductPayload | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const name = asString(data.name).trim();
  if (!name) return null;

  return {
    name,
    namePa: asString(data.namePa).trim(),
    nameHi: asString(data.nameHi).trim(),
    category: (PRODUCT_CATEGORIES as string[]).includes(String(data.category))
      ? (data.category as ProductCategory)
      : "amplifier",
    company: asString(data.company).trim(),
    model: asString(data.model).trim() || name,
    power: asString(data.power).trim(),
    price: asString(data.price).trim(),
    priceMin: asNumberOrNull(data.priceMin),
    description: asString(data.description),
    descriptionPa: asString(data.descriptionPa),
    descriptionHi: asString(data.descriptionHi),
    specification: asString(data.specification),
    images: asStringArray(data.images),
    featured: Boolean(data.featured),
    sortOrder: typeof data.sortOrder === "number" ? data.sortOrder : 0,
  };
}

export type GalleryPayload = {
  image: string;
  category: GalleryCategory;
  caption: string;
  captionPa: string;
  captionHi: string;
  sortOrder: number;
};

export function parseGalleryInput(body: unknown): GalleryPayload | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const image = asString(data.image).trim();
  if (!image) return null;

  return {
    image,
    // Existence is checked against the database in the route.
    category: asString(data.category).trim() || "show",
    caption: asString(data.caption).trim(),
    captionPa: asString(data.captionPa).trim(),
    captionHi: asString(data.captionHi).trim(),
    sortOrder: typeof data.sortOrder === "number" ? data.sortOrder : 0,
  };
}

export type PostPayload = {
  title: string;
  titlePa: string;
  titleHi: string;
  slug: string;
  excerpt: string;
  excerptPa: string;
  excerptHi: string;
  content: string;
  contentPa: string;
  contentHi: string;
  coverImage: string;
  published: boolean;
};

export function parsePostInput(body: unknown): PostPayload | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const title = asString(data.title).trim();
  if (!title) return null;

  return {
    title,
    titlePa: asString(data.titlePa).trim(),
    titleHi: asString(data.titleHi).trim(),
    slug: asString(data.slug).trim(),
    excerpt: asString(data.excerpt).trim(),
    excerptPa: asString(data.excerptPa).trim(),
    excerptHi: asString(data.excerptHi).trim(),
    content: asString(data.content),
    contentPa: asString(data.contentPa),
    contentHi: asString(data.contentHi),
    coverImage: asString(data.coverImage).trim(),
    published: data.published !== false,
  };
}

export type PackagePayload = {
  title: string;
  titlePa: string;
  titleHi: string;
  description: string;
  descriptionPa: string;
  descriptionHi: string;
  includes: string[];
  includesPa: string[];
  includesHi: string[];
  price: string;
  priceMin: number | null;
  image: string;
  sortOrder: number;
};

export function parsePackageInput(body: unknown): PackagePayload | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const title = asString(data.title).trim();
  if (!title) return null;

  return {
    title,
    titlePa: asString(data.titlePa).trim(),
    titleHi: asString(data.titleHi).trim(),
    description: asString(data.description),
    descriptionPa: asString(data.descriptionPa),
    descriptionHi: asString(data.descriptionHi),
    includes: asStringArray(data.includes),
    includesPa: asStringArray(data.includesPa),
    includesHi: asStringArray(data.includesHi),
    price: asString(data.price).trim(),
    priceMin: asNumberOrNull(data.priceMin),
    image: asString(data.image).trim(),
    sortOrder: typeof data.sortOrder === "number" ? data.sortOrder : 0,
  };
}

/** Accepts a YouTube URL (watch, youtu.be, shorts, embed) or a bare video id. */
export function youtubeId(value: string): string | null {
  const trimmed = value.trim();
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/,
  );
  return match ? match[1] : null;
}

function asEvents(value: unknown): ArtistEvent[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object")
    .map((item) => ({
      title: asString(item.title).trim(),
      place: asString(item.place).trim(),
      year: asString(item.year).trim(),
    }))
    .filter((item) => item.title);
}

export type ArtistPayload = {
  name: string;
  namePa: string;
  nameHi: string;
  slug: string;
  role: string;
  rolePa: string;
  roleHi: string;
  bio: string;
  bioPa: string;
  bioHi: string;
  image: string;
  photos: string[];
  events: ArtistEvent[];
  videos: string[];
  featured: boolean;
  published: boolean;
  sortOrder: number;
  sameAs: string[];
  bookable: boolean;
  genres: string[];
  languages: string[];
  budgetBand: string;
  eventTypes: string[];
  firstWorkedYear: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
};

export function parseArtistInput(body: unknown): ArtistPayload | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const name = asString(data.name).trim();
  if (!name) return null;

  return {
    name,
    namePa: asString(data.namePa).trim(),
    nameHi: asString(data.nameHi).trim(),
    slug: asString(data.slug).trim(),
    role: asString(data.role).trim(),
    rolePa: asString(data.rolePa).trim(),
    roleHi: asString(data.roleHi).trim(),
    bio: asString(data.bio),
    bioPa: asString(data.bioPa),
    bioHi: asString(data.bioHi),
    image: asString(data.image).trim(),
    photos: asStringArray(data.photos),
    events: asEvents(data.events),
    videos: asStringArray(data.videos)
      .map(youtubeId)
      .filter((id): id is string => id !== null),
    featured: Boolean(data.featured),
    published: data.published !== false,
    sortOrder: typeof data.sortOrder === "number" ? data.sortOrder : 0,
    sameAs: asStringArray(data.sameAs),
    bookable: Boolean(data.bookable),
    genres: asStringArray(data.genres),
    languages: asStringArray(data.languages),
    budgetBand: asString(data.budgetBand).trim(),
    eventTypes: asStringArray(data.eventTypes),
    firstWorkedYear: asString(data.firstWorkedYear).trim(),
    metaTitle: asString(data.metaTitle).trim(),
    metaDescription: asString(data.metaDescription).trim(),
    ogImage: asString(data.ogImage).trim(),
  };
}

export type ShowPayload = {
  title: string;
  titlePa: string;
  titleHi: string;
  slug: string;
  date: string;
  venue: string;
  city: string;
  areaSlug: string;
  crowdSize: number | null;
  caption: string;
  captionPa: string;
  captionHi: string;
  photos: string[];
  videos: string[];
  artistIds: number[];
  productIds: number[];
  serviceSlugs: string[];
  equipment: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
};

export function parseShowInput(body: unknown): ShowPayload | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const title = asString(data.title).trim();
  if (!title) return null;

  return {
    title,
    titlePa: asString(data.titlePa).trim(),
    titleHi: asString(data.titleHi).trim(),
    slug: asString(data.slug).trim(),
    date: asString(data.date).trim(),
    venue: asString(data.venue).trim(),
    city: asString(data.city).trim(),
    areaSlug: asString(data.areaSlug).trim(),
    crowdSize: asNumberOrNull(data.crowdSize),
    caption: asString(data.caption),
    captionPa: asString(data.captionPa),
    captionHi: asString(data.captionHi),
    photos: asStringArray(data.photos),
    videos: asStringArray(data.videos)
      .map(youtubeId)
      .filter((id): id is string => id !== null),
    artistIds: asNumberArray(data.artistIds),
    productIds: asNumberArray(data.productIds),
    serviceSlugs: [...new Set(asStringArray(data.serviceSlugs))].filter((slug) =>
      SERVICE_SLUGS.has(slug),
    ),
    equipment: asString(data.equipment).trim(),
    featured: Boolean(data.featured),
    published: data.published !== false,
    sortOrder: typeof data.sortOrder === "number" ? data.sortOrder : 0,
  };
}

export type LeadPayload = {
  name: string;
  phone: string;
  need: string;
  productId: number | null;
  productName: string;
  eventDate: string;
  location: string;
  callTime: string;
  note: string;
  locale: string;
};

export function normalizePhone(value: string) {
  return normalizePhoneInput(value);
}

export function parseLeadInput(body: unknown): LeadPayload | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const name = asString(data.name).trim();
  const phone = normalizePhone(asString(data.phone));
  if (!name || phone.length !== 10) return null;

  return {
    name,
    phone,
    need: asString(data.need).trim(),
    productId: asNumberOrNull(data.productId),
    productName: asString(data.productName).trim(),
    eventDate: asString(data.eventDate).trim(),
    location: asString(data.location).trim(),
    callTime: asString(data.callTime).trim(),
    note: asString(data.note).trim(),
    locale: asString(data.locale, "pa").trim() || "pa",
  };
}

export function parseLeadStatus(value: unknown): LeadStatus | null {
  return value === "new" || value === "called" || value === "done" ? value : null;
}

export type GalleryCategoryPayload = {
  name: string;
  namePa: string;
  nameHi: string;
  sortOrder: number;
};

export function parseGalleryCategoryInput(body: unknown): GalleryCategoryPayload | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const name = asString(data.name).trim().slice(0, 60);
  if (!name) return null;
  return {
    name,
    namePa: asString(data.namePa).trim().slice(0, 60),
    nameHi: asString(data.nameHi).trim().slice(0, 60),
    sortOrder: typeof data.sortOrder === "number" ? data.sortOrder : 0,
  };
}
