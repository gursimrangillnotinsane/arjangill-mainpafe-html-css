import "server-only";

import { Pool, types, type PoolClient } from "pg";
import { schemaSql as buildSchemaSql, ensureSchema } from "@/lib/db-schema.mjs";
import { seedArtists, seedGallery, seedPackages, seedPosts, seedProducts } from "@/lib/seed";
import type { ProductCategory } from "@/lib/types";

/*
 * PostgreSQL access for the CMS.
 *
 * Connection: DATABASE_URL, or DATABASE_PATH when it holds a postgres:// URL.
 * Schema:     DATABASE_SCHEMA (default "public").
 * Tables are prefixed `web_` so they can share a schema with other apps
 * without clashing. They are created on first use; empty tables get the
 * starter content from seed.ts.
 */

// Return timestamps as "YYYY-MM-DD HH:MM:SS" (UTC), the format the app uses.
const toUtcText = (value: string) => new Date(value).toISOString().slice(0, 19).replace("T", " ");
types.setTypeParser(types.builtins.TIMESTAMPTZ, toUtcText);
types.setTypeParser(types.builtins.TIMESTAMP, (value) => toUtcText(`${value}Z`));
// COUNT(*) and BIGINT come back as strings by default.
types.setTypeParser(types.builtins.INT8, (value) => Number.parseInt(value, 10));

function connectionString() {
  const url = process.env.DATABASE_URL || process.env.DATABASE_PATH;
  if (!url || !/^postgres(ql)?:\/\//.test(url)) {
    throw new Error(
      "Database not configured: set DATABASE_URL (or DATABASE_PATH) to a postgres:// connection string.",
    );
  }
  return url;
}

function quoteIdent(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

const SCHEMA = process.env.DATABASE_SCHEMA || "public";

/** Fully qualified table names. Use as `${T.products}` inside SQL. */
export const T = {
  products: `${quoteIdent(SCHEMA)}.web_products`,
  gallery: `${quoteIdent(SCHEMA)}.web_gallery_items`,
  galleryCategories: `${quoteIdent(SCHEMA)}.web_gallery_categories`,
  posts: `${quoteIdent(SCHEMA)}.web_posts`,
  packages: `${quoteIdent(SCHEMA)}.web_packages`,
  artists: `${quoteIdent(SCHEMA)}.web_artists`,
  shows: `${quoteIdent(SCHEMA)}.web_shows`,
  leads: `${quoteIdent(SCHEMA)}.web_leads`,
  settings: `${quoteIdent(SCHEMA)}.web_settings`,
  uploads: `${quoteIdent(SCHEMA)}.web_uploads`,
} as const;

const globalForDb = globalThis as unknown as {
  __arjangillPool?: Pool;
  __arjangillReady?: Promise<void>;
  __arjangillSchemaVersion?: number;
};

// Bump when db-schema.mjs changes so a running dev server re-applies it.
const SCHEMA_VERSION = 4;

function pool() {
  if (!globalForDb.__arjangillPool) {
    globalForDb.__arjangillPool = new Pool({
      connectionString: connectionString(),
      max: Number(process.env.DATABASE_POOL_MAX || 5),
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      // TLS follows `sslmode` in the URL; DATABASE_SSL=true forces it for hosts
      // with self-signed certificates.
      ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined,
    });
  }
  return globalForDb.__arjangillPool;
}

/* ----------------------------------------------------------------- schema */

function schemaSql() {
  return buildSchemaSql(quoteIdent(SCHEMA));
}

async function isEmpty(client: PoolClient, table: string) {
  const { rows } = await client.query(`SELECT EXISTS (SELECT 1 FROM ${table}) AS present`);
  return !rows[0].present;
}

/** Starter gallery categories; admins can rename, add and remove them. */
const DEFAULT_GALLERY_CATEGORIES = [
  { slug: "shop", name: "Our shop", pa: "ਸਾਡਾ ਸਟੋਰ", hi: "हमारी दुकान" },
  { slug: "buses", name: "Buses", pa: "ਬੱਸਾਂ", hi: "बसें" },
  { slug: "deals", name: "Deals & offers", pa: "ਆਫ਼ਰ ਅਤੇ ਡੀਲ", hi: "ऑफ़र और डील" },
  { slug: "show", name: "Shows", pa: "ਸ਼ੋਅ", hi: "शो" },
  { slug: "us", name: "Team", pa: "ਟੀਮ", hi: "टीम" },
];

async function seedEmptyTables(client: PoolClient) {
  if (await isEmpty(client, T.galleryCategories)) {
    for (const [index, category] of DEFAULT_GALLERY_CATEGORIES.entries()) {
      await client.query(
        `INSERT INTO ${T.galleryCategories} (slug, name, name_pa, name_hi, sort_order)
         VALUES ($1, $2, $3, $4, $5) ON CONFLICT (slug) DO NOTHING`,
        [category.slug, category.name, category.pa, category.hi, index],
      );
    }
  }

  if (await isEmpty(client, T.products)) {
    for (const [index, product] of seedProducts.entries()) {
      await client.query(
        `INSERT INTO ${T.products} (name, slug, category, model, images, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [product.name, slugify(product.name), product.category, product.name, JSON.stringify([product.image]), index],
      );
    }
  }

  if (await isEmpty(client, T.gallery)) {
    for (const [index, item] of seedGallery.entries()) {
      await client.query(`INSERT INTO ${T.gallery} (image, category, sort_order) VALUES ($1, $2, $3)`, [
        item.image,
        item.category,
        index,
      ]);
    }
  }

  if (await isEmpty(client, T.posts)) {
    for (const post of seedPosts) {
      await client.query(
        `INSERT INTO ${T.posts} (title, slug, excerpt, content, cover_image, published)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [post.title, post.slug, post.excerpt, post.content, post.coverImage, post.published],
      );
    }
  }

  if (await isEmpty(client, T.artists)) {
    for (const [index, artist] of seedArtists.entries()) {
      await client.query(
        `INSERT INTO ${T.artists} (name, name_pa, name_hi, slug, role, role_pa, role_hi, published, sort_order)
         VALUES ($1, $2, $3, $4, 'Punjabi singer', 'ਪੰਜਾਬੀ ਗਾਇਕ', 'पंजाबी गायक', false, $5)`,
        [artist.name, artist.namePa, artist.nameHi, slugify(artist.name), index],
      );
    }
  }

  if (await isEmpty(client, T.packages)) {
    for (const [index, pkg] of seedPackages.entries()) {
      await client.query(
        `INSERT INTO ${T.packages} (title, title_pa, title_hi, description, description_pa, description_hi,
           includes, includes_pa, includes_hi, price, price_min, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
        [
          pkg.title,
          pkg.titlePa,
          pkg.titleHi,
          pkg.description,
          pkg.descriptionPa,
          pkg.descriptionHi,
          JSON.stringify(pkg.includes),
          JSON.stringify(pkg.includesPa),
          JSON.stringify(pkg.includesHi),
          pkg.price,
          pkg.priceMin,
          index,
        ],
      );
    }
  }
}

/**
 * Creates the tables and seeds empty ones, once per process. An advisory lock
 * keeps two server processes from racing on first start.
 */
function ready() {
  if (globalForDb.__arjangillSchemaVersion !== SCHEMA_VERSION) {
    globalForDb.__arjangillReady = undefined;
    globalForDb.__arjangillSchemaVersion = SCHEMA_VERSION;
  }
  if (!globalForDb.__arjangillReady) {
    globalForDb.__arjangillReady = (async () => {
      const client = await pool().connect();
      try {
        await client.query("BEGIN");
        await client.query("SELECT pg_advisory_xact_lock(hashtext('arjangill-website-schema'))");
        await ensureSchema(client, SCHEMA);
        await client.query(schemaSql());
        if (process.env.DATABASE_SEED !== "false") await seedEmptyTables(client);
        await client.query("COMMIT");
      } catch (error) {
        await client.query("ROLLBACK").catch(() => {});
        globalForDb.__arjangillReady = undefined;
        throw error;
      } finally {
        client.release();
      }
    })();
  }
  return globalForDb.__arjangillReady;
}

/* ---------------------------------------------------------------- queries */

type Params = unknown[] | Record<string, unknown>;

/**
 * Accepts `?` placeholders with an array, or `@name` placeholders with an
 * object, and converts them to Postgres `$n` parameters.
 */
function compile(sql: string, params?: Params): [string, unknown[]] {
  if (!params) return [sql, []];
  if (Array.isArray(params)) {
    let index = 0;
    return [sql.replace(/\?/g, () => `$${++index}`), params];
  }
  const values: unknown[] = [];
  const positions = new Map<string, number>();
  const text = sql.replace(/@([A-Za-z_]\w*)/g, (_, name: string) => {
    if (!(name in params)) throw new Error(`Missing SQL parameter @${name}`);
    if (!positions.has(name)) {
      values.push(params[name]);
      positions.set(name, values.length);
    }
    return `$${positions.get(name)}`;
  });
  return [text, values];
}

export async function all<Row>(sql: string, params?: Params): Promise<Row[]> {
  await ready();
  const [text, values] = compile(sql, params);
  const result = await pool().query(text, values);
  return result.rows as Row[];
}

export async function get<Row>(sql: string, params?: Params): Promise<Row | undefined> {
  const rows = await all<Row>(sql, params);
  return rows[0];
}

/** Runs a statement. Add `RETURNING id` to an INSERT to get the new id back. */
export async function run(sql: string, params?: Params): Promise<{ id: number | null; count: number }> {
  await ready();
  const [text, values] = compile(sql, params);
  const result = await pool().query(text, values);
  const first = result.rows[0] as { id?: number } | undefined;
  return { id: first?.id ?? null, count: result.rowCount ?? 0 };
}

/** For health checks and scripts. */
export async function ensureDatabase() {
  await ready();
}

/* ---------------------------------------------------------------- helpers */

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export const PRODUCT_CATEGORIES: ProductCategory[] = ["amplifier", "mixer", "manufactured"];
