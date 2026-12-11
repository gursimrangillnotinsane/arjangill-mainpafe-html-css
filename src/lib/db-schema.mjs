/*
 * Table definitions for the website CMS (PostgreSQL). Plain JavaScript so the
 * app (src/lib/db.ts) and the maintenance scripts share one source of truth.
 * Every statement is idempotent.
 */

/** @param {string} schema quoted schema identifier, e.g. "\"public\"" */
export function schemaSql(schema) {
  return `
    CREATE TABLE IF NOT EXISTS ${schema}.web_products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      name_pa TEXT NOT NULL DEFAULT '',
      name_hi TEXT NOT NULL DEFAULT '',
      slug TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'amplifier',
      company TEXT NOT NULL DEFAULT '',
      model TEXT NOT NULL DEFAULT '',
      power TEXT NOT NULL DEFAULT '',
      price TEXT NOT NULL DEFAULT '',
      price_min INTEGER,
      description TEXT NOT NULL DEFAULT '',
      description_pa TEXT NOT NULL DEFAULT '',
      description_hi TEXT NOT NULL DEFAULT '',
      specification TEXT NOT NULL DEFAULT '',
      images JSONB NOT NULL DEFAULT '[]',
      featured BOOLEAN NOT NULL DEFAULT false,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS web_products_slug_idx ON ${schema}.web_products (slug);

    CREATE TABLE IF NOT EXISTS ${schema}.web_gallery_items (
      id SERIAL PRIMARY KEY,
      image TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'show',
      caption TEXT NOT NULL DEFAULT '',
      caption_pa TEXT NOT NULL DEFAULT '',
      caption_hi TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS ${schema}.web_gallery_categories (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      name_pa TEXT NOT NULL DEFAULT '',
      name_hi TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS ${schema}.web_posts (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      title_pa TEXT NOT NULL DEFAULT '',
      title_hi TEXT NOT NULL DEFAULT '',
      slug TEXT NOT NULL UNIQUE,
      excerpt TEXT NOT NULL DEFAULT '',
      excerpt_pa TEXT NOT NULL DEFAULT '',
      excerpt_hi TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      content_pa TEXT NOT NULL DEFAULT '',
      content_hi TEXT NOT NULL DEFAULT '',
      cover_image TEXT NOT NULL DEFAULT '',
      published BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS ${schema}.web_packages (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      title_pa TEXT NOT NULL DEFAULT '',
      title_hi TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      description_pa TEXT NOT NULL DEFAULT '',
      description_hi TEXT NOT NULL DEFAULT '',
      includes JSONB NOT NULL DEFAULT '[]',
      includes_pa JSONB NOT NULL DEFAULT '[]',
      includes_hi JSONB NOT NULL DEFAULT '[]',
      price TEXT NOT NULL DEFAULT '',
      price_min INTEGER,
      image TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS ${schema}.web_artists (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      name_pa TEXT NOT NULL DEFAULT '',
      name_hi TEXT NOT NULL DEFAULT '',
      slug TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL DEFAULT '',
      role_pa TEXT NOT NULL DEFAULT '',
      role_hi TEXT NOT NULL DEFAULT '',
      bio TEXT NOT NULL DEFAULT '',
      bio_pa TEXT NOT NULL DEFAULT '',
      bio_hi TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      photos JSONB NOT NULL DEFAULT '[]',
      events JSONB NOT NULL DEFAULT '[]',
      videos JSONB NOT NULL DEFAULT '[]',
      featured BOOLEAN NOT NULL DEFAULT false,
      published BOOLEAN NOT NULL DEFAULT true,
      sort_order INTEGER NOT NULL DEFAULT 0,
      same_as JSONB NOT NULL DEFAULT '[]',
      bookable BOOLEAN NOT NULL DEFAULT false,
      genres JSONB NOT NULL DEFAULT '[]',
      languages JSONB NOT NULL DEFAULT '[]',
      budget_band TEXT NOT NULL DEFAULT '',
      event_types JSONB NOT NULL DEFAULT '[]',
      first_worked_year TEXT NOT NULL DEFAULT '',
      meta_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      og_image TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS ${schema}.web_shows (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      title_pa TEXT NOT NULL DEFAULT '',
      title_hi TEXT NOT NULL DEFAULT '',
      slug TEXT NOT NULL UNIQUE,
      date TEXT NOT NULL DEFAULT '',
      venue TEXT NOT NULL DEFAULT '',
      city TEXT NOT NULL DEFAULT '',
      area_slug TEXT NOT NULL DEFAULT '',
      crowd_size INTEGER,
      caption TEXT NOT NULL DEFAULT '',
      caption_pa TEXT NOT NULL DEFAULT '',
      caption_hi TEXT NOT NULL DEFAULT '',
      photos JSONB NOT NULL DEFAULT '[]',
      videos JSONB NOT NULL DEFAULT '[]',
      artist_ids JSONB NOT NULL DEFAULT '[]',
      product_ids JSONB NOT NULL DEFAULT '[]',
      equipment TEXT NOT NULL DEFAULT '',
      featured BOOLEAN NOT NULL DEFAULT false,
      published BOOLEAN NOT NULL DEFAULT true,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    -- Which services a show/project belongs to (service slugs from src/lib/services.ts).
    -- Drives "Recently done" on each service page.
    ALTER TABLE ${schema}.web_shows ADD COLUMN IF NOT EXISTS service_slugs JSONB NOT NULL DEFAULT '[]';

    CREATE TABLE IF NOT EXISTS ${schema}.web_leads (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      need TEXT NOT NULL DEFAULT '',
      product_id INTEGER,
      product_name TEXT NOT NULL DEFAULT '',
      event_date TEXT NOT NULL DEFAULT '',
      location TEXT NOT NULL DEFAULT '',
      call_time TEXT NOT NULL DEFAULT '',
      note TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      locale TEXT NOT NULL DEFAULT 'pa',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS web_leads_created_idx ON ${schema}.web_leads (created_at DESC);

    -- Images uploaded through the admin. Kept in the database so they survive
    -- redeploys on hosts without a persistent disk (Vercel). Served at /uploads/<filename>.
    CREATE TABLE IF NOT EXISTS ${schema}.web_uploads (
      filename TEXT PRIMARY KEY,
      content_type TEXT NOT NULL,
      data BYTEA NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    -- Small key/value store for values the app renews itself (e.g. the Instagram token).
    CREATE TABLE IF NOT EXISTS ${schema}.web_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `;
}

/**
 * Creates the schema only when it is missing: CREATE SCHEMA IF NOT EXISTS
 * still needs the CREATE privilege on the database, which app users often lack.
 * @param {{ query: (sql: string, params?: unknown[]) => Promise<{ rows: any[] }> }} client
 * @param {string} name unquoted schema name
 */
export async function ensureSchema(client, name) {
  const { rows } = await client.query("SELECT 1 FROM pg_namespace WHERE nspname = $1", [name]);
  if (rows.length === 0) await client.query(`CREATE SCHEMA "${name.replace(/"/g, '""')}"`);
}

export const WEB_TABLES = [
  "web_products",
  "web_gallery_items",
  "web_gallery_categories",
  "web_posts",
  "web_packages",
  "web_artists",
  "web_shows",
  "web_leads",
  "web_settings",
  "web_uploads",
];
