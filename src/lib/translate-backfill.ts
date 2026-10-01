import "server-only";

import { revalidateTag } from "next/cache";
import {
  TAGS,
  getArtist,
  getGalleryCategory,
  getGalleryItem,
  getPackage,
  getPost,
  getProduct,
  getShow,
  listArtists,
  listGalleryCategories,
  listGalleryItems,
  listPackages,
  listPosts,
  listProducts,
  listShows,
  updateArtist,
  updateGalleryCategory,
  updateGalleryItem,
  updatePackage,
  updatePost,
  updateProduct,
  updateShow,
} from "@/lib/cms";
import { translateFields } from "@/lib/translate";

/*
 * Fills in missing Punjabi/Hindi text across existing content. Runs one item
 * per request so the admin can show progress and nothing hits a timeout.
 * Hand-written translations are never overwritten.
 */

type Row = Record<string, unknown> & { id: number };

/** [english, punjabi, hindi] keys; `lines` marks string[] fields. */
type FieldSet = readonly [string, string, string, "lines"?];

type Kind = {
  label: (row: Row) => string;
  list: () => Promise<Row[]>;
  get: (id: number) => Promise<Row | null>;
  save: (id: number, row: Row) => Promise<void>;
  tag: string;
  sets: readonly FieldSet[];
};

const kinds = {
  products: {
    label: (row) => String(row.name),
    list: async () => (await listProducts()) as unknown as Row[],
    get: async (id) => (await getProduct(id)) as unknown as Row | null,
    save: async (id, row) => {
      await updateProduct(id, row as never);
    },
    tag: TAGS.products,
    sets: [
      ["name", "namePa", "nameHi"],
      ["description", "descriptionPa", "descriptionHi"],
    ],
  },
  packages: {
    label: (row) => String(row.title),
    list: async () => (await listPackages()) as unknown as Row[],
    get: async (id) => (await getPackage(id)) as unknown as Row | null,
    save: async (id, row) => {
      await updatePackage(id, row as never);
    },
    tag: TAGS.packages,
    sets: [
      ["title", "titlePa", "titleHi"],
      ["description", "descriptionPa", "descriptionHi"],
      ["includes", "includesPa", "includesHi", "lines"],
    ],
  },
  posts: {
    label: (row) => String(row.title),
    list: async () => (await listPosts({ publishedOnly: false })) as unknown as Row[],
    get: async (id) => (await getPost(id)) as unknown as Row | null,
    save: async (id, row) => {
      await updatePost(id, row as never);
    },
    tag: TAGS.posts,
    sets: [
      ["title", "titlePa", "titleHi"],
      ["excerpt", "excerptPa", "excerptHi"],
      ["content", "contentPa", "contentHi"],
    ],
  },
  artists: {
    label: (row) => String(row.name),
    list: async () => (await listArtists({ publishedOnly: false })) as unknown as Row[],
    get: async (id) => (await getArtist(id)) as unknown as Row | null,
    save: async (id, row) => {
      await updateArtist(id, row as never);
    },
    tag: TAGS.artists,
    sets: [
      ["name", "namePa", "nameHi"],
      ["role", "rolePa", "roleHi"],
      ["bio", "bioPa", "bioHi"],
    ],
  },
  shows: {
    label: (row) => String(row.title),
    list: async () => (await listShows({ publishedOnly: false })) as unknown as Row[],
    get: async (id) => (await getShow(id)) as unknown as Row | null,
    save: async (id, row) => {
      await updateShow(id, row as never);
    },
    tag: TAGS.shows,
    sets: [
      ["title", "titlePa", "titleHi"],
      ["caption", "captionPa", "captionHi"],
    ],
  },
  gallery: {
    label: (row) => String(row.caption),
    list: async () => (await listGalleryItems()) as unknown as Row[],
    get: async (id) => (await getGalleryItem(id)) as unknown as Row | null,
    save: async (id, row) => {
      await updateGalleryItem(id, row as never);
    },
    tag: TAGS.gallery,
    sets: [["caption", "captionPa", "captionHi"]],
  },
  galleryCategories: {
    label: (row) => String(row.name),
    list: async () => (await listGalleryCategories()) as unknown as Row[],
    get: async (id) => (await getGalleryCategory(id)) as unknown as Row | null,
    save: async (id, row) => {
      await updateGalleryCategory(id, row as never);
    },
    tag: TAGS.gallery,
    sets: [["name", "namePa", "nameHi"]],
  },
} satisfies Record<string, Kind>;

export type BackfillKind = keyof typeof kinds;

export function isBackfillKind(value: unknown): value is BackfillKind {
  return typeof value === "string" && value in kinds;
}

function asText(value: unknown) {
  if (Array.isArray(value)) return value.join("\n");
  return typeof value === "string" ? value : "";
}

/** English fields that still need at least one translation. */
function missingFields(row: Row, sets: readonly FieldSet[]) {
  const fields: Record<string, string> = {};
  for (const [en, pa, hi] of sets) {
    const source = asText(row[en]);
    if (!source.trim()) continue;
    if (!asText(row[pa]).trim() || !asText(row[hi]).trim()) fields[en] = source;
  }
  return fields;
}

export async function pendingTranslations() {
  const pending: { kind: BackfillKind; id: number; label: string }[] = [];
  for (const [kind, config] of Object.entries(kinds) as [BackfillKind, Kind][]) {
    for (const row of await config.list()) {
      if (Object.keys(missingFields(row, config.sets)).length > 0) {
        pending.push({ kind, id: row.id, label: config.label(row) || `#${row.id}` });
      }
    }
  }
  return pending;
}

export async function backfillItem(kind: BackfillKind, id: number) {
  const config: Kind = kinds[kind];
  const row = await config.get(id);
  if (!row) return { updated: 0 };

  const fields = missingFields(row, config.sets);
  if (Object.keys(fields).length === 0) return { updated: 0 };

  const result = await translateFields(fields);
  const next: Row = { ...row };
  let updated = 0;
  for (const [en, pa, hi, mode] of config.sets) {
    if (!(en in fields)) continue;
    for (const [key, value] of [
      [pa, result.pa[en]],
      [hi, result.hi[en]],
    ] as const) {
      if (!value || asText(row[key]).trim()) continue;
      next[key] =
        mode === "lines"
          ? value
              .split("\n")
              .map((line) => line.trim())
              .filter(Boolean)
          : value;
      updated += 1;
    }
  }

  if (updated > 0) {
    await config.save(id, next);
    revalidateTag(config.tag, { expire: 0 });
  }
  return { updated };
}
