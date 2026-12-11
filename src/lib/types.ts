import type { Locale } from "@/lib/i18n";

export type ProductCategory = "amplifier" | "mixer" | "manufactured";

export type Product = {
  id: number;
  name: string;
  namePa: string;
  nameHi: string;
  slug: string;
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
  createdAt: string;
  updatedAt: string;
};

/** Slug of an admin-managed gallery category. */
export type GalleryCategory = string;

export type GalleryCategoryInfo = {
  id: number;
  slug: string;
  name: string;
  namePa: string;
  nameHi: string;
  sortOrder: number;
};

export type GalleryItem = {
  id: number;
  image: string;
  category: GalleryCategory;
  caption: string;
  captionPa: string;
  captionHi: string;
  sortOrder: number;
  createdAt: string;
};

export type Post = {
  id: number;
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
  createdAt: string;
  updatedAt: string;
};

export type Package = {
  id: number;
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
  createdAt: string;
};

export type ArtistEvent = {
  title: string;
  place: string;
  year: string;
};

export type Artist = {
  id: number;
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
  createdAt: string;
  updatedAt: string;
  /** External profile links (Spotify, Wikipedia, YouTube, ...) used for entity linking. */
  sameAs: string[];
  /** True when the artist can be booked through us, not merely "we did their sound". */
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

export type Show = {
  id: number;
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
  /** Service slugs (live-sound, installation, ...) this job counts as a project for. */
  serviceSlugs: string[];
  equipment: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type LeadStatus = "new" | "called" | "done";

export type Lead = {
  id: number;
  name: string;
  phone: string;
  need: string;
  productId: number | null;
  productName: string;
  eventDate: string;
  location: string;
  callTime: string;
  note: string;
  status: LeadStatus;
  locale: string;
  createdAt: string;
};

export const categoryLabels: Record<ProductCategory, string> = {
  amplifier: "Amplifier",
  mixer: "Mixer",
  manufactured: "Manufactured",
};

export const productCategories: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "amplifier", label: "Amplifier" },
  { value: "mixer", label: "Mixer" },
  { value: "manufactured", label: "Manufactured" },
];


export const leadStatuses: LeadStatus[] = ["new", "called", "done"];

function pick(locale: Locale, en: string, pa: string, hi: string) {
  if (locale === "pa" && pa) return pa;
  if (locale === "hi" && hi) return hi;
  return en;
}

export function productName(product: Product, locale: Locale) {
  return pick(locale, product.name, product.namePa, product.nameHi);
}

export function productDescription(product: Product, locale: Locale) {
  return pick(locale, product.description, product.descriptionPa, product.descriptionHi);
}

export function postTitle(post: Post, locale: Locale) {
  return pick(locale, post.title, post.titlePa, post.titleHi);
}

export function postExcerpt(post: Post, locale: Locale) {
  return pick(locale, post.excerpt, post.excerptPa, post.excerptHi);
}

export function postContent(post: Post, locale: Locale) {
  return pick(locale, post.content, post.contentPa, post.contentHi);
}

export function packageTitle(pkg: Package, locale: Locale) {
  return pick(locale, pkg.title, pkg.titlePa, pkg.titleHi);
}

export function packageDescription(pkg: Package, locale: Locale) {
  return pick(locale, pkg.description, pkg.descriptionPa, pkg.descriptionHi);
}

export function packageIncludes(pkg: Package, locale: Locale) {
  if (locale === "pa" && pkg.includesPa.length > 0) return pkg.includesPa;
  if (locale === "hi" && pkg.includesHi.length > 0) return pkg.includesHi;
  return pkg.includes;
}

export function galleryCaption(item: GalleryItem, locale: Locale) {
  return pick(locale, item.caption, item.captionPa, item.captionHi);
}

export function artistName(artist: Artist, locale: Locale) {
  return pick(locale, artist.name, artist.namePa, artist.nameHi);
}

export function artistRole(artist: Artist, locale: Locale) {
  return pick(locale, artist.role, artist.rolePa, artist.roleHi);
}

export function artistBio(artist: Artist, locale: Locale) {
  return pick(locale, artist.bio, artist.bioPa, artist.bioHi);
}

export function showTitle(show: Show, locale: Locale) {
  return pick(locale, show.title, show.titlePa, show.titleHi);
}

export function showCaption(show: Show, locale: Locale) {
  return pick(locale, show.caption, show.captionPa, show.captionHi);
}

export function galleryCategoryName(category: GalleryCategoryInfo, locale: Locale) {
  return pick(locale, category.name, category.namePa, category.nameHi);
}
