import "server-only";

import { unstable_cache } from "next/cache";
import { PRODUCT_CATEGORIES, T, all, get, run, slugify } from "@/lib/db";
import type {
  Artist,
  ArtistEvent,
  GalleryCategory,
  GalleryCategoryInfo,
  GalleryItem,
  Lead,
  LeadStatus,
  Package,
  Post,
  Product,
  ProductCategory,
  Show,
} from "@/lib/types";

type ProductRow = {
  id: number;
  name: string;
  name_pa: string;
  name_hi: string;
  slug: string;
  category: string;
  company: string;
  model: string;
  power: string;
  price: string;
  price_min: number | null;
  description: string;
  description_pa: string;
  description_hi: string;
  specification: string;
  images: unknown;
  featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

type GalleryRow = {
  id: number;
  image: string;
  category: string;
  caption: string;
  caption_pa: string;
  caption_hi: string;
  sort_order: number;
  created_at: string;
};

type PostRow = {
  id: number;
  title: string;
  title_pa: string;
  title_hi: string;
  slug: string;
  excerpt: string;
  excerpt_pa: string;
  excerpt_hi: string;
  content: string;
  content_pa: string;
  content_hi: string;
  cover_image: string;
  published: boolean;
  created_at: string;
  updated_at: string;
};

type PackageRow = {
  id: number;
  title: string;
  title_pa: string;
  title_hi: string;
  description: string;
  description_pa: string;
  description_hi: string;
  includes: unknown;
  includes_pa: unknown;
  includes_hi: unknown;
  price: string;
  price_min: number | null;
  image: string;
  sort_order: number;
  created_at: string;
};

type ArtistRow = {
  id: number;
  name: string;
  name_pa: string;
  name_hi: string;
  slug: string;
  role: string;
  role_pa: string;
  role_hi: string;
  bio: string;
  bio_pa: string;
  bio_hi: string;
  image: string;
  photos: unknown;
  events: unknown;
  videos: unknown;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  same_as: unknown;
  bookable: boolean;
  genres: unknown;
  languages: unknown;
  budget_band: string;
  event_types: unknown;
  first_worked_year: string;
  meta_title: string;
  meta_description: string;
  og_image: string;
};

type ShowRow = {
  id: number;
  title: string;
  title_pa: string;
  title_hi: string;
  slug: string;
  date: string;
  venue: string;
  city: string;
  area_slug: string;
  crowd_size: number | null;
  caption: string;
  caption_pa: string;
  caption_hi: string;
  photos: unknown;
  videos: unknown;
  artist_ids: unknown;
  product_ids: unknown;
  service_slugs: unknown;
  equipment: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

type LeadRow = {
  id: number;
  name: string;
  phone: string;
  need: string;
  product_id: number | null;
  product_name: string;
  event_date: string;
  location: string;
  call_time: string;
  note: string;
  status: string;
  locale: string;
  created_at: string;
};

/** JSONB columns arrive parsed; older text values are parsed here. */
function jsonValue(value: unknown): unknown {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function parseStringArray(value: unknown): string[] {
  try {
    const parsed = jsonValue(value);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function parseNumberArray(value: unknown): number[] {
  try {
    const parsed = jsonValue(value);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is number => typeof item === "number")
      : [];
  } catch {
    return [];
  }
}

function toProductCategory(value: string): ProductCategory {
  return (PRODUCT_CATEGORIES as string[]).includes(value)
    ? (value as ProductCategory)
    : "amplifier";
}


function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    namePa: row.name_pa,
    nameHi: row.name_hi,
    slug: row.slug,
    category: toProductCategory(row.category),
    company: row.company,
    model: row.model,
    power: row.power,
    price: row.price,
    priceMin: row.price_min,
    description: row.description,
    descriptionPa: row.description_pa,
    descriptionHi: row.description_hi,
    specification: row.specification,
    images: parseStringArray(row.images),
    featured: Boolean(row.featured),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapGallery(row: GalleryRow): GalleryItem {
  return {
    id: row.id,
    image: row.image,
    category: row.category || "show",
    caption: row.caption,
    captionPa: row.caption_pa,
    captionHi: row.caption_hi,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
  };
}

function mapPost(row: PostRow): Post {
  return {
    id: row.id,
    title: row.title,
    titlePa: row.title_pa,
    titleHi: row.title_hi,
    slug: row.slug,
    excerpt: row.excerpt,
    excerptPa: row.excerpt_pa,
    excerptHi: row.excerpt_hi,
    content: row.content,
    contentPa: row.content_pa,
    contentHi: row.content_hi,
    coverImage: row.cover_image,
    published: Boolean(row.published),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapPackage(row: PackageRow): Package {
  return {
    id: row.id,
    title: row.title,
    titlePa: row.title_pa,
    titleHi: row.title_hi,
    description: row.description,
    descriptionPa: row.description_pa,
    descriptionHi: row.description_hi,
    includes: parseStringArray(row.includes),
    includesPa: parseStringArray(row.includes_pa),
    includesHi: parseStringArray(row.includes_hi),
    price: row.price,
    priceMin: row.price_min,
    image: row.image,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
  };
}

function parseEvents(value: unknown): ArtistEvent[] {
  try {
    const parsed = jsonValue(value);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object")
      .map((item) => ({
        title: typeof item.title === "string" ? item.title : "",
        place: typeof item.place === "string" ? item.place : "",
        year: typeof item.year === "string" ? item.year : "",
      }))
      .filter((item) => item.title);
  } catch {
    return [];
  }
}

function mapArtist(row: ArtistRow): Artist {
  return {
    id: row.id,
    name: row.name,
    namePa: row.name_pa,
    nameHi: row.name_hi,
    slug: row.slug,
    role: row.role,
    rolePa: row.role_pa,
    roleHi: row.role_hi,
    bio: row.bio,
    bioPa: row.bio_pa,
    bioHi: row.bio_hi,
    image: row.image,
    photos: parseStringArray(row.photos),
    events: parseEvents(row.events),
    videos: parseStringArray(row.videos),
    featured: Boolean(row.featured),
    published: Boolean(row.published),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    sameAs: parseStringArray(row.same_as),
    bookable: Boolean(row.bookable),
    genres: parseStringArray(row.genres),
    languages: parseStringArray(row.languages),
    budgetBand: row.budget_band,
    eventTypes: parseStringArray(row.event_types),
    firstWorkedYear: row.first_worked_year,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    ogImage: row.og_image,
  };
}

function mapShow(row: ShowRow): Show {
  return {
    id: row.id,
    title: row.title,
    titlePa: row.title_pa,
    titleHi: row.title_hi,
    slug: row.slug,
    date: row.date,
    venue: row.venue,
    city: row.city,
    areaSlug: row.area_slug,
    crowdSize: row.crowd_size,
    caption: row.caption,
    captionPa: row.caption_pa,
    captionHi: row.caption_hi,
    photos: parseStringArray(row.photos),
    videos: parseStringArray(row.videos),
    artistIds: parseNumberArray(row.artist_ids),
    productIds: parseNumberArray(row.product_ids),
    serviceSlugs: parseStringArray(row.service_slugs),
    equipment: row.equipment,
    featured: Boolean(row.featured),
    published: Boolean(row.published),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapLead(row: LeadRow): Lead {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    need: row.need,
    productId: row.product_id,
    productName: row.product_name,
    eventDate: row.event_date,
    location: row.location,
    callTime: row.call_time,
    note: row.note,
    status: (["new", "called", "done"] as string[]).includes(row.status)
      ? (row.status as LeadStatus)
      : "new",
    locale: row.locale,
    createdAt: row.created_at,
  };
}

/**
 * Cache tags used to invalidate public content. Mutation routes call
 * `revalidateTag(TAGS.products)` and friends so cached reads refresh without a
 * full re-render of every page.
 */
export const TAGS = {
  products: "products",
  gallery: "gallery",
  posts: "posts",
  packages: "packages",
  artists: "artists",
  shows: "shows",
  brands: "brands",
} as const;

/* ------------------------------- products ------------------------------- */

async function readProducts(): Promise<Product[]> {
  const rows = await all<ProductRow>(`SELECT * FROM ${T.products} ORDER BY sort_order ASC, id ASC`);
  return rows.map(mapProduct);
}

export const listProducts = unstable_cache(readProducts, ["products"], {
  tags: [TAGS.products],
});

export async function getProduct(id: number): Promise<Product | null> {
  const row = await get<ProductRow>(`SELECT * FROM ${T.products} WHERE id = ?`, [id]);
  return row ? mapProduct(row) : null;
}

async function readProductBySlug(slug: string): Promise<Product | null> {
  const row = await get<ProductRow>(`SELECT * FROM ${T.products} WHERE slug = ?`, [slug]);
  return row ? mapProduct(row) : null;
}

export const getProductBySlug = unstable_cache(readProductBySlug, ["product-by-slug"], {
  tags: [TAGS.products],
});

export type ProductInput = {
  name: string;
  namePa?: string;
  nameHi?: string;
  category: ProductCategory;
  company?: string;
  model?: string;
  power?: string;
  price?: string;
  priceMin?: number | null;
  description?: string;
  descriptionPa?: string;
  descriptionHi?: string;
  specification?: string;
  images?: string[];
  featured?: boolean;
  sortOrder?: number;
};

function productParams(input: ProductInput, slug: string, sortOrder: number) {
  return {
    name: input.name,
    namePa: input.namePa ?? "",
    nameHi: input.nameHi ?? "",
    slug,
    category: input.category,
    company: input.company ?? "",
    model: input.model ?? input.name,
    power: input.power ?? "",
    price: input.price ?? "",
    priceMin: input.priceMin ?? null,
    description: input.description ?? "",
    descriptionPa: input.descriptionPa ?? "",
    descriptionHi: input.descriptionHi ?? "",
    specification: input.specification ?? "",
    images: JSON.stringify(input.images ?? []),
    featured: Boolean(input.featured),
    sortOrder,
  };
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const { id } = await run(
    `INSERT INTO ${T.products}
      (name, name_pa, name_hi, slug, category, company, model, power, price, price_min,
       description, description_pa, description_hi, specification, images, featured, sort_order)
     VALUES
      (@name, @namePa, @nameHi, @slug, @category, @company, @model, @power, @price, @priceMin,
       @description, @descriptionPa, @descriptionHi, @specification, @images, @featured, @sortOrder)
     RETURNING id`,
    productParams(input, slugify(input.name), input.sortOrder ?? 0),
  );
  return (await getProduct(id as number)) as Product;
}

export async function updateProduct(id: number, input: ProductInput): Promise<Product | null> {
  const existing = await getProduct(id);
  if (!existing) return null;

  await run(
    `UPDATE ${T.products} SET
      name = @name, name_pa = @namePa, name_hi = @nameHi, slug = @slug, category = @category,
      company = @company, model = @model, power = @power, price = @price, price_min = @priceMin,
      description = @description, description_pa = @descriptionPa, description_hi = @descriptionHi,
      specification = @specification, images = @images, featured = @featured,
      sort_order = @sortOrder, updated_at = now()
     WHERE id = @id`,
    {
      id,
      // Keep the URL stable once created, so renaming does not break links.
      ...productParams(input, existing.slug || slugify(input.name), input.sortOrder ?? existing.sortOrder),
    },
  );
  return getProduct(id);
}

export async function deleteProduct(id: number) {
  await run(`DELETE FROM ${T.products} WHERE id = ?`, [id]);
}

/* -------------------------------- gallery ------------------------------- */

async function readGalleryItems(category?: GalleryCategory): Promise<GalleryItem[]> {
  const rows = category
    ? await all<GalleryRow>(
        `SELECT * FROM ${T.gallery} WHERE category = ? ORDER BY sort_order ASC, id ASC`,
        [category],
      )
    : await all<GalleryRow>(`SELECT * FROM ${T.gallery} ORDER BY sort_order ASC, id ASC`);
  return rows.map(mapGallery);
}

export const listGalleryItems = unstable_cache(readGalleryItems, ["gallery"], {
  tags: [TAGS.gallery],
});

export async function getGalleryItem(id: number): Promise<GalleryItem | null> {
  const row = await get<GalleryRow>(`SELECT * FROM ${T.gallery} WHERE id = ?`, [id]);
  return row ? mapGallery(row) : null;
}

export type GalleryInput = {
  image: string;
  category: GalleryCategory;
  caption?: string;
  captionPa?: string;
  captionHi?: string;
  sortOrder?: number;
};

export async function createGalleryItem(input: GalleryInput): Promise<GalleryItem> {
  const { id } = await run(
    `INSERT INTO ${T.gallery} (image, category, caption, caption_pa, caption_hi, sort_order)
     VALUES (@image, @category, @caption, @captionPa, @captionHi, @sortOrder)
     RETURNING id`,
    {
      image: input.image,
      category: input.category,
      caption: input.caption ?? "",
      captionPa: input.captionPa ?? "",
      captionHi: input.captionHi ?? "",
      sortOrder: input.sortOrder ?? 0,
    },
  );
  return (await getGalleryItem(id as number)) as GalleryItem;
}

export async function updateGalleryItem(id: number, input: GalleryInput): Promise<GalleryItem | null> {
  const existing = await getGalleryItem(id);
  if (!existing) return null;

  await run(
    `UPDATE ${T.gallery} SET image = @image, category = @category, caption = @caption,
      caption_pa = @captionPa, caption_hi = @captionHi, sort_order = @sortOrder WHERE id = @id`,
    {
      id,
      image: input.image,
      category: input.category,
      caption: input.caption ?? "",
      captionPa: input.captionPa ?? "",
      captionHi: input.captionHi ?? "",
      sortOrder: input.sortOrder ?? existing.sortOrder,
    },
  );
  return getGalleryItem(id);
}

export async function deleteGalleryItem(id: number) {
  await run(`DELETE FROM ${T.gallery} WHERE id = ?`, [id]);
}

/* --------------------------------- posts -------------------------------- */

async function readPosts(options?: { publishedOnly?: boolean }): Promise<Post[]> {
  const where = options?.publishedOnly ? "WHERE published" : "";
  const rows = await all<PostRow>(
    `SELECT * FROM ${T.posts} ${where} ORDER BY created_at DESC, id DESC`,
  );
  return rows.map(mapPost);
}

export const listPosts = unstable_cache(readPosts, ["posts"], {
  tags: [TAGS.posts],
});

async function readPostBySlug(
  slug: string,
  options?: { publishedOnly?: boolean },
): Promise<Post | null> {
  const row = await get<PostRow>(`SELECT * FROM ${T.posts} WHERE slug = ?`, [slug]);
  if (!row) return null;
  const post = mapPost(row);
  if (options?.publishedOnly && !post.published) return null;
  return post;
}

export const getPostBySlug = unstable_cache(readPostBySlug, ["post-by-slug"], {
  tags: [TAGS.posts],
});

export async function getPost(id: number): Promise<Post | null> {
  const row = await get<PostRow>(`SELECT * FROM ${T.posts} WHERE id = ?`, [id]);
  return row ? mapPost(row) : null;
}

export type PostInput = {
  title: string;
  titlePa?: string;
  titleHi?: string;
  slug?: string;
  excerpt?: string;
  excerptPa?: string;
  excerptHi?: string;
  content?: string;
  contentPa?: string;
  contentHi?: string;
  coverImage?: string;
  published?: boolean;
};

/** Finds a free slug in `table`, appending -1, -2, ... when taken. */
async function uniqueSlug(table: string, base: string, fallback: string, ignoreId?: number) {
  const root = slugify(base) || `${fallback}-${Date.now()}`;
  let slug = root;
  for (let suffix = 1; ; suffix += 1) {
    const row = await get<{ id: number }>(`SELECT id FROM ${table} WHERE slug = ?`, [slug]);
    if (!row || row.id === ignoreId) return slug;
    slug = `${root}-${suffix}`;
  }
}

function postParams(input: PostInput, slug: string) {
  return {
    title: input.title,
    titlePa: input.titlePa ?? "",
    titleHi: input.titleHi ?? "",
    slug,
    excerpt: input.excerpt ?? "",
    excerptPa: input.excerptPa ?? "",
    excerptHi: input.excerptHi ?? "",
    content: input.content ?? "",
    contentPa: input.contentPa ?? "",
    contentHi: input.contentHi ?? "",
    coverImage: input.coverImage ?? "",
    published: input.published !== false,
  };
}

export async function createPost(input: PostInput): Promise<Post> {
  const slug = await uniqueSlug(T.posts, input.slug || input.title, "post");
  const { id } = await run(
    `INSERT INTO ${T.posts}
      (title, title_pa, title_hi, slug, excerpt, excerpt_pa, excerpt_hi, content, content_pa, content_hi, cover_image, published)
     VALUES
      (@title, @titlePa, @titleHi, @slug, @excerpt, @excerptPa, @excerptHi, @content, @contentPa, @contentHi, @coverImage, @published)
     RETURNING id`,
    postParams(input, slug),
  );
  return (await getPost(id as number)) as Post;
}

export async function updatePost(id: number, input: PostInput): Promise<Post | null> {
  const existing = await getPost(id);
  if (!existing) return null;

  const slug = await uniqueSlug(T.posts, input.slug || existing.slug || input.title, "post", id);
  await run(
    `UPDATE ${T.posts} SET title = @title, title_pa = @titlePa, title_hi = @titleHi, slug = @slug,
      excerpt = @excerpt, excerpt_pa = @excerptPa, excerpt_hi = @excerptHi,
      content = @content, content_pa = @contentPa, content_hi = @contentHi,
      cover_image = @coverImage, published = @published, updated_at = now()
     WHERE id = @id`,
    { id, ...postParams(input, slug) },
  );
  return getPost(id);
}

export async function deletePost(id: number) {
  await run(`DELETE FROM ${T.posts} WHERE id = ?`, [id]);
}

/* ------------------------------- packages ------------------------------- */

async function readPackages(): Promise<Package[]> {
  const rows = await all<PackageRow>(`SELECT * FROM ${T.packages} ORDER BY sort_order ASC, id ASC`);
  return rows.map(mapPackage);
}

export const listPackages = unstable_cache(readPackages, ["packages"], {
  tags: [TAGS.packages],
});

export async function getPackage(id: number): Promise<Package | null> {
  const row = await get<PackageRow>(`SELECT * FROM ${T.packages} WHERE id = ?`, [id]);
  return row ? mapPackage(row) : null;
}

export type PackageInput = {
  title: string;
  titlePa?: string;
  titleHi?: string;
  description?: string;
  descriptionPa?: string;
  descriptionHi?: string;
  includes?: string[];
  includesPa?: string[];
  includesHi?: string[];
  price?: string;
  priceMin?: number | null;
  image?: string;
  sortOrder?: number;
};

function packageParams(input: PackageInput, sortOrder: number) {
  return {
    title: input.title,
    titlePa: input.titlePa ?? "",
    titleHi: input.titleHi ?? "",
    description: input.description ?? "",
    descriptionPa: input.descriptionPa ?? "",
    descriptionHi: input.descriptionHi ?? "",
    includes: JSON.stringify(input.includes ?? []),
    includesPa: JSON.stringify(input.includesPa ?? []),
    includesHi: JSON.stringify(input.includesHi ?? []),
    price: input.price ?? "",
    priceMin: input.priceMin ?? null,
    image: input.image ?? "",
    sortOrder,
  };
}

export async function createPackage(input: PackageInput): Promise<Package> {
  const { id } = await run(
    `INSERT INTO ${T.packages}
      (title, title_pa, title_hi, description, description_pa, description_hi,
       includes, includes_pa, includes_hi, price, price_min, image, sort_order)
     VALUES
      (@title, @titlePa, @titleHi, @description, @descriptionPa, @descriptionHi,
       @includes, @includesPa, @includesHi, @price, @priceMin, @image, @sortOrder)
     RETURNING id`,
    packageParams(input, input.sortOrder ?? 0),
  );
  return (await getPackage(id as number)) as Package;
}

export async function updatePackage(id: number, input: PackageInput): Promise<Package | null> {
  const existing = await getPackage(id);
  if (!existing) return null;

  await run(
    `UPDATE ${T.packages} SET title = @title, title_pa = @titlePa, title_hi = @titleHi,
      description = @description, description_pa = @descriptionPa, description_hi = @descriptionHi,
      includes = @includes, includes_pa = @includesPa, includes_hi = @includesHi,
      price = @price, price_min = @priceMin, image = @image, sort_order = @sortOrder
     WHERE id = @id`,
    { id, ...packageParams(input, input.sortOrder ?? existing.sortOrder) },
  );
  return getPackage(id);
}

export async function deletePackage(id: number) {
  await run(`DELETE FROM ${T.packages} WHERE id = ?`, [id]);
}

/* -------------------------------- artists ------------------------------- */

async function readArtists(options?: { publishedOnly?: boolean }): Promise<Artist[]> {
  const where = options?.publishedOnly ? "WHERE published" : "";
  const rows = await all<ArtistRow>(
    `SELECT * FROM ${T.artists} ${where} ORDER BY sort_order ASC, id ASC`,
  );
  return rows.map(mapArtist);
}

export const listArtists = unstable_cache(readArtists, ["artists"], {
  tags: [TAGS.artists],
});

export async function getArtist(id: number): Promise<Artist | null> {
  const row = await get<ArtistRow>(`SELECT * FROM ${T.artists} WHERE id = ?`, [id]);
  return row ? mapArtist(row) : null;
}

async function readArtistBySlug(
  slug: string,
  options?: { publishedOnly?: boolean },
): Promise<Artist | null> {
  const row = await get<ArtistRow>(`SELECT * FROM ${T.artists} WHERE slug = ?`, [slug]);
  if (!row) return null;
  if (options?.publishedOnly && !row.published) return null;
  return mapArtist(row);
}

export const getArtistBySlug = unstable_cache(readArtistBySlug, ["artist-by-slug"], {
  tags: [TAGS.artists],
});

export type ArtistInput = {
  name: string;
  namePa?: string;
  nameHi?: string;
  slug?: string;
  role?: string;
  rolePa?: string;
  roleHi?: string;
  bio?: string;
  bioPa?: string;
  bioHi?: string;
  image?: string;
  photos?: string[];
  events?: ArtistEvent[];
  videos?: string[];
  featured?: boolean;
  published?: boolean;
  sortOrder?: number;
  sameAs?: string[];
  bookable?: boolean;
  genres?: string[];
  languages?: string[];
  budgetBand?: string;
  eventTypes?: string[];
  firstWorkedYear?: string;
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
};

function artistParams(input: ArtistInput, slug: string, sortOrder: number) {
  return {
    name: input.name,
    namePa: input.namePa ?? "",
    nameHi: input.nameHi ?? "",
    slug,
    role: input.role ?? "",
    rolePa: input.rolePa ?? "",
    roleHi: input.roleHi ?? "",
    bio: input.bio ?? "",
    bioPa: input.bioPa ?? "",
    bioHi: input.bioHi ?? "",
    image: input.image ?? "",
    photos: JSON.stringify(input.photos ?? []),
    events: JSON.stringify(input.events ?? []),
    videos: JSON.stringify(input.videos ?? []),
    featured: Boolean(input.featured),
    published: input.published !== false,
    sortOrder,
    sameAs: JSON.stringify(input.sameAs ?? []),
    bookable: Boolean(input.bookable),
    genres: JSON.stringify(input.genres ?? []),
    languages: JSON.stringify(input.languages ?? []),
    budgetBand: input.budgetBand ?? "",
    eventTypes: JSON.stringify(input.eventTypes ?? []),
    firstWorkedYear: input.firstWorkedYear ?? "",
    metaTitle: input.metaTitle ?? "",
    metaDescription: input.metaDescription ?? "",
    ogImage: input.ogImage ?? "",
  };
}

export async function createArtist(input: ArtistInput): Promise<Artist> {
  const slug = await uniqueSlug(T.artists, input.slug || input.name, "artist");
  const { id } = await run(
    `INSERT INTO ${T.artists}
      (name, name_pa, name_hi, slug, role, role_pa, role_hi, bio, bio_pa, bio_hi,
       image, photos, events, videos, featured, published, sort_order,
       same_as, bookable, genres, languages, budget_band, event_types,
       first_worked_year, meta_title, meta_description, og_image)
     VALUES
      (@name, @namePa, @nameHi, @slug, @role, @rolePa, @roleHi, @bio, @bioPa, @bioHi,
       @image, @photos, @events, @videos, @featured, @published, @sortOrder,
       @sameAs, @bookable, @genres, @languages, @budgetBand, @eventTypes,
       @firstWorkedYear, @metaTitle, @metaDescription, @ogImage)
     RETURNING id`,
    artistParams(input, slug, input.sortOrder ?? 0),
  );
  return (await getArtist(id as number)) as Artist;
}

export async function updateArtist(id: number, input: ArtistInput): Promise<Artist | null> {
  const existing = await getArtist(id);
  if (!existing) return null;

  const slug = await uniqueSlug(T.artists, input.slug || existing.slug || input.name, "artist", id);
  await run(
    `UPDATE ${T.artists} SET name = @name, name_pa = @namePa, name_hi = @nameHi, slug = @slug,
      role = @role, role_pa = @rolePa, role_hi = @roleHi,
      bio = @bio, bio_pa = @bioPa, bio_hi = @bioHi,
      image = @image, photos = @photos, events = @events, videos = @videos,
      featured = @featured, published = @published, sort_order = @sortOrder,
      same_as = @sameAs, bookable = @bookable, genres = @genres, languages = @languages,
      budget_band = @budgetBand, event_types = @eventTypes, first_worked_year = @firstWorkedYear,
      meta_title = @metaTitle, meta_description = @metaDescription, og_image = @ogImage,
      updated_at = now()
     WHERE id = @id`,
    { id, ...artistParams(input, slug, input.sortOrder ?? existing.sortOrder) },
  );
  return getArtist(id);
}

export async function deleteArtist(id: number) {
  await run(`DELETE FROM ${T.artists} WHERE id = ?`, [id]);
}

/* --------------------------------- shows -------------------------------- */

function sortShows(shows: Show[]) {
  return shows.sort((a, b) => {
    if (a.date && b.date) return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    if (a.date) return -1;
    if (b.date) return 1;
    return a.sortOrder - b.sortOrder || b.id - a.id;
  });
}

async function readShows(options?: {
  publishedOnly?: boolean;
  artistId?: number;
  areaSlug?: string;
  serviceSlug?: string;
  limit?: number;
}): Promise<Show[]> {
  const rows = await all<ShowRow>(`SELECT * FROM ${T.shows} ORDER BY sort_order ASC, id DESC`);

  let shows = rows.map(mapShow);
  if (options?.publishedOnly) shows = shows.filter((show) => show.published);
  if (options?.artistId) {
    shows = shows.filter((show) => show.artistIds.includes(options.artistId as number));
  }
  if (options?.areaSlug) shows = shows.filter((show) => show.areaSlug === options.areaSlug);
  if (options?.serviceSlug) {
    shows = shows.filter((show) => show.serviceSlugs.includes(options.serviceSlug as string));
  }

  shows = sortShows(shows);
  if (options?.limit) shows = shows.slice(0, options.limit);
  return shows;
}

export const listShows = unstable_cache(readShows, ["shows"], {
  tags: [TAGS.shows],
});

async function readShowBySlug(
  slug: string,
  options?: { publishedOnly?: boolean },
): Promise<Show | null> {
  const row = await get<ShowRow>(`SELECT * FROM ${T.shows} WHERE slug = ?`, [slug]);
  if (!row) return null;
  const show = mapShow(row);
  if (options?.publishedOnly && !show.published) return null;
  return show;
}

export const getShowBySlug = unstable_cache(readShowBySlug, ["show-by-slug"], {
  tags: [TAGS.shows],
});

export async function getShow(id: number): Promise<Show | null> {
  const row = await get<ShowRow>(`SELECT * FROM ${T.shows} WHERE id = ?`, [id]);
  return row ? mapShow(row) : null;
}

export type ShowInput = {
  title: string;
  titlePa?: string;
  titleHi?: string;
  slug?: string;
  date?: string;
  venue?: string;
  city?: string;
  areaSlug?: string;
  crowdSize?: number | null;
  caption?: string;
  captionPa?: string;
  captionHi?: string;
  photos?: string[];
  videos?: string[];
  artistIds?: number[];
  productIds?: number[];
  serviceSlugs?: string[];
  equipment?: string;
  featured?: boolean;
  published?: boolean;
  sortOrder?: number;
};

function showParams(input: ShowInput, slug: string, sortOrder: number) {
  return {
    title: input.title,
    titlePa: input.titlePa ?? "",
    titleHi: input.titleHi ?? "",
    slug,
    date: input.date ?? "",
    venue: input.venue ?? "",
    city: input.city ?? "",
    areaSlug: input.areaSlug ?? "",
    crowdSize: input.crowdSize ?? null,
    caption: input.caption ?? "",
    captionPa: input.captionPa ?? "",
    captionHi: input.captionHi ?? "",
    photos: JSON.stringify(input.photos ?? []),
    videos: JSON.stringify(input.videos ?? []),
    artistIds: JSON.stringify(input.artistIds ?? []),
    productIds: JSON.stringify(input.productIds ?? []),
    serviceSlugs: JSON.stringify(input.serviceSlugs ?? []),
    equipment: input.equipment ?? "",
    featured: Boolean(input.featured),
    published: input.published !== false,
    sortOrder,
  };
}

export async function createShow(input: ShowInput): Promise<Show> {
  const slug = await uniqueSlug(T.shows, input.slug || input.title, "show");
  const { id } = await run(
    `INSERT INTO ${T.shows}
      (title, title_pa, title_hi, slug, date, venue, city, area_slug, crowd_size,
       caption, caption_pa, caption_hi, photos, videos, artist_ids, product_ids,
       service_slugs, equipment, featured, published, sort_order)
     VALUES
      (@title, @titlePa, @titleHi, @slug, @date, @venue, @city, @areaSlug, @crowdSize,
       @caption, @captionPa, @captionHi, @photos, @videos, @artistIds, @productIds,
       @serviceSlugs, @equipment, @featured, @published, @sortOrder)
     RETURNING id`,
    showParams(input, slug, input.sortOrder ?? 0),
  );
  return (await getShow(id as number)) as Show;
}

export async function updateShow(id: number, input: ShowInput): Promise<Show | null> {
  const existing = await getShow(id);
  if (!existing) return null;

  const slug = await uniqueSlug(T.shows, input.slug || existing.slug || input.title, "show", id);
  await run(
    `UPDATE ${T.shows} SET title = @title, title_pa = @titlePa, title_hi = @titleHi, slug = @slug,
      date = @date, venue = @venue, city = @city, area_slug = @areaSlug, crowd_size = @crowdSize,
      caption = @caption, caption_pa = @captionPa, caption_hi = @captionHi,
      photos = @photos, videos = @videos, artist_ids = @artistIds, product_ids = @productIds,
      service_slugs = @serviceSlugs, equipment = @equipment, featured = @featured, published = @published,
      sort_order = @sortOrder, updated_at = now()
     WHERE id = @id`,
    { id, ...showParams(input, slug, input.sortOrder ?? existing.sortOrder) },
  );
  return getShow(id);
}

export async function deleteShow(id: number) {
  await run(`DELETE FROM ${T.shows} WHERE id = ?`, [id]);
}

/* --------------------------------- leads -------------------------------- */

export async function listLeads(): Promise<Lead[]> {
  const rows = await all<LeadRow>(`SELECT * FROM ${T.leads} ORDER BY created_at DESC, id DESC`);
  return rows.map(mapLead);
}

export type LeadInput = {
  name: string;
  phone: string;
  need?: string;
  productId?: number | null;
  productName?: string;
  eventDate?: string;
  location?: string;
  callTime?: string;
  note?: string;
  locale?: string;
};

async function getLead(id: number): Promise<Lead | null> {
  const row = await get<LeadRow>(`SELECT * FROM ${T.leads} WHERE id = ?`, [id]);
  return row ? mapLead(row) : null;
}

export async function createLead(input: LeadInput): Promise<Lead> {
  const { id } = await run(
    `INSERT INTO ${T.leads}
      (name, phone, need, product_id, product_name, event_date, location, call_time, note, locale)
     VALUES
      (@name, @phone, @need, @productId, @productName, @eventDate, @location, @callTime, @note, @locale)
     RETURNING id`,
    {
      name: input.name,
      phone: input.phone,
      need: input.need ?? "",
      productId: input.productId ?? null,
      productName: input.productName ?? "",
      eventDate: input.eventDate ?? "",
      location: input.location ?? "",
      callTime: input.callTime ?? "",
      note: input.note ?? "",
      locale: input.locale ?? "pa",
    },
  );
  return (await getLead(id as number)) as Lead;
}

export async function updateLeadStatus(id: number, status: LeadStatus): Promise<Lead | null> {
  await run(`UPDATE ${T.leads} SET status = ? WHERE id = ?`, [status, id]);
  return getLead(id);
}

export async function deleteLead(id: number) {
  await run(`DELETE FROM ${T.leads} WHERE id = ?`, [id]);
}

export async function countLeads(status?: LeadStatus): Promise<number> {
  const row = status
    ? await get<{ count: number }>(`SELECT COUNT(*) AS count FROM ${T.leads} WHERE status = ?`, [status])
    : await get<{ count: number }>(`SELECT COUNT(*) AS count FROM ${T.leads}`);
  return row?.count ?? 0;
}

/** Product id -> how many published shows list it as equipment used. */
export async function productShowCounts(): Promise<Record<number, number>> {
  const counts: Record<number, number> = {};
  for (const show of await listShows({ publishedOnly: true })) {
    for (const id of show.productIds) counts[id] = (counts[id] ?? 0) + 1;
  }
  return counts;
}

/* --------------------------- gallery categories -------------------------- */

type GalleryCategoryRow = {
  id: number;
  slug: string;
  name: string;
  name_pa: string;
  name_hi: string;
  sort_order: number;
};

function mapGalleryCategory(row: GalleryCategoryRow): GalleryCategoryInfo {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    namePa: row.name_pa,
    nameHi: row.name_hi,
    sortOrder: row.sort_order,
  };
}

async function readGalleryCategories(): Promise<GalleryCategoryInfo[]> {
  const rows = await all<GalleryCategoryRow>(
    `SELECT * FROM ${T.galleryCategories} ORDER BY sort_order ASC, id ASC`,
  );
  return rows.map(mapGalleryCategory);
}

export const listGalleryCategories = unstable_cache(readGalleryCategories, ["gallery-categories"], {
  tags: [TAGS.gallery],
});

export async function getGalleryCategory(id: number): Promise<GalleryCategoryInfo | null> {
  const row = await get<GalleryCategoryRow>(`SELECT * FROM ${T.galleryCategories} WHERE id = ?`, [id]);
  return row ? mapGalleryCategory(row) : null;
}

export async function galleryCategoryExists(slug: string) {
  return Boolean(await get(`SELECT 1 FROM ${T.galleryCategories} WHERE slug = ?`, [slug]));
}

export type GalleryCategoryInput = {
  name: string;
  namePa?: string;
  nameHi?: string;
  sortOrder?: number;
};

export async function createGalleryCategory(input: GalleryCategoryInput): Promise<GalleryCategoryInfo> {
  const slug = await uniqueSlug(T.galleryCategories, input.name, "category");
  const { id } = await run(
    `INSERT INTO ${T.galleryCategories} (slug, name, name_pa, name_hi, sort_order)
     VALUES (@slug, @name, @namePa, @nameHi, @sortOrder) RETURNING id`,
    {
      slug,
      name: input.name,
      namePa: input.namePa ?? "",
      nameHi: input.nameHi ?? "",
      sortOrder: input.sortOrder ?? 0,
    },
  );
  return (await getGalleryCategory(id as number)) as GalleryCategoryInfo;
}

/** Renames a category. The slug stays, so photos and links keep working. */
export async function updateGalleryCategory(
  id: number,
  input: GalleryCategoryInput,
): Promise<GalleryCategoryInfo | null> {
  const existing = await getGalleryCategory(id);
  if (!existing) return null;
  await run(
    `UPDATE ${T.galleryCategories} SET name = @name, name_pa = @namePa, name_hi = @nameHi,
      sort_order = @sortOrder WHERE id = @id`,
    {
      id,
      name: input.name,
      namePa: input.namePa ?? "",
      nameHi: input.nameHi ?? "",
      sortOrder: input.sortOrder ?? existing.sortOrder,
    },
  );
  return getGalleryCategory(id);
}

/** Deletes a category only when no photo uses it; returns how many do. */
export async function deleteGalleryCategory(id: number): Promise<{ deleted: boolean; inUse: number }> {
  const existing = await getGalleryCategory(id);
  if (!existing) return { deleted: false, inUse: 0 };
  const row = await get<{ count: number }>(
    `SELECT COUNT(*) AS count FROM ${T.gallery} WHERE category = ?`,
    [existing.slug],
  );
  const inUse = row?.count ?? 0;
  if (inUse > 0) return { deleted: false, inUse };
  await run(`DELETE FROM ${T.galleryCategories} WHERE id = ?`, [id]);
  return { deleted: true, inUse: 0 };
}
