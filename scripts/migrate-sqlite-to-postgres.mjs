/*
 * One-time copy of the old SQLite CMS database into PostgreSQL.
 *
 *   node scripts/migrate-sqlite-to-postgres.mjs              copy (refuses if Postgres already has data)
 *   node scripts/migrate-sqlite-to-postgres.mjs --dry-run    show what would be copied
 *   node scripts/migrate-sqlite-to-postgres.mjs --replace    empty the web_* tables first
 *
 * Reads SQLITE_PATH (default data/cms.db) and writes to DATABASE_URL /
 * DATABASE_PATH in schema DATABASE_SCHEMA. Only the website's own web_* tables
 * are ever written. Ids are kept, so links and references stay valid. The
 * whole copy runs in one transaction: it either fully succeeds or changes nothing.
 */
import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import pg from "pg";
import { ensureSchema, schemaSql } from "../src/lib/db-schema.mjs";

if (fs.existsSync(".env")) process.loadEnvFile(".env");

const sqlitePath = process.env.SQLITE_PATH || path.join(process.cwd(), "data", "cms.db");
const url = process.env.DATABASE_URL || process.env.DATABASE_PATH;
const schemaName = process.env.DATABASE_SCHEMA || "public";
const dryRun = process.argv.includes("--dry-run");
const replace = process.argv.includes("--replace");

if (!url || !/^postgres(ql)?:\/\//.test(url)) {
  console.error("Set DATABASE_URL (or DATABASE_PATH) to a postgres:// URL.");
  process.exit(1);
}
if (!fs.existsSync(sqlitePath)) {
  console.error(`SQLite database not found at ${sqlitePath}`);
  process.exit(1);
}

const q = (identifier) => `"${identifier.replace(/"/g, '""')}"`;
const schema = q(schemaName);

// SQLite table -> Postgres table
const TABLES = [
  ["products", "web_products"],
  ["gallery_items", "web_gallery_items"],
  ["posts", "web_posts"],
  ["packages", "web_packages"],
  ["artists", "web_artists"],
  ["shows", "web_shows"],
  ["leads", "web_leads"],
];

function convert(value, type) {
  if (value === null || value === undefined) return null;
  if (type === "boolean") return Boolean(value);
  if (type === "jsonb") {
    try {
      return JSON.stringify(JSON.parse(value));
    } catch {
      return "[]";
    }
  }
  if (type === "timestamp with time zone") {
    const text = String(value);
    return /[zZ]|[+-]\d\d:?\d\d$/.test(text) ? text : `${text.replace(" ", "T")}Z`;
  }
  return value;
}

const lite = new Database(sqlitePath, { readonly: true });
const client = new pg.Client({
  connectionString: url,
  ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined,
});

try {
  await client.connect();
  await client.query("BEGIN");
  await client.query("SELECT pg_advisory_xact_lock(hashtext('arjangill-website-schema'))");
  await ensureSchema(client, schemaName);
  await client.query(schemaSql(schema));

  const plan = [];
  for (const [from, to] of TABLES) {
    const exists = lite
      .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?")
      .get(from);
    const rows = exists ? lite.prepare(`SELECT * FROM ${from} ORDER BY id`).all() : [];
    const { rows: countRows } = await client.query(`SELECT count(*)::int AS n FROM ${schema}.${to}`);
    plan.push({ from, to, rows, existing: countRows[0].n });
  }

  console.log(`SQLite ${sqlitePath} -> Postgres schema ${schemaName}`);
  for (const item of plan) {
    console.log(`  ${item.from.padEnd(14)} ${String(item.rows.length).padStart(4)} rows -> ${item.to} (has ${item.existing})`);
  }

  const occupied = plan.filter((item) => item.existing > 0);
  if (occupied.length > 0 && !replace) {
    throw new Error(
      `Postgres already has website data in ${occupied.map((item) => item.to).join(", ")}. ` +
        "Re-run with --replace to empty those web_* tables first.",
    );
  }
  if (dryRun) {
    await client.query("ROLLBACK");
    console.log("Dry run: nothing written.");
    process.exit(0);
  }

  for (const item of plan) {
    if (replace) await client.query(`TRUNCATE ${schema}.${item.to} RESTART IDENTITY`);
    if (item.rows.length === 0) continue;

    const { rows: columns } = await client.query(
      `SELECT column_name, data_type FROM information_schema.columns
       WHERE table_schema = $1 AND table_name = $2`,
      [schemaName, item.to],
    );
    const types = new Map(columns.map((column) => [column.column_name, column.data_type]));
    const names = Object.keys(item.rows[0]).filter((name) => types.has(name));

    for (const row of item.rows) {
      const values = names.map((name) => convert(row[name], types.get(name)));
      const placeholders = names.map((_, index) => `$${index + 1}`).join(", ");
      await client.query(
        `INSERT INTO ${schema}.${item.to} (${names.map(q).join(", ")}) VALUES (${placeholders})`,
        values,
      );
    }

    // Continue ids after the highest copied id.
    await client.query(
      `SELECT setval(pg_get_serial_sequence($1, 'id'), GREATEST((SELECT max(id) FROM ${schema}.${item.to}), 1))`,
      [`${schemaName}.${item.to}`],
    );
  }

  await client.query("COMMIT");
  console.log("Done. All rows copied.");
} catch (error) {
  await client.query("ROLLBACK").catch(() => {});
  console.error(`Migration failed, nothing was changed: ${error.message.replace(/:\/\/[^@]*@/, "://<redacted>@")}`);
  process.exitCode = 1;
} finally {
  lite.close();
  await client.end().catch(() => {});
}
