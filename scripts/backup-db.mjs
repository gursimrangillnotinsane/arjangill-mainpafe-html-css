/*
 * Backs up the website's web_* tables with pg_dump (must be installed).
 *
 *   npm run db:backup
 *
 * Env: DATABASE_URL / DATABASE_PATH, DATABASE_SCHEMA, BACKUP_DIR (default
 * ./backups), BACKUP_KEEP (default 14). Only the website tables are dumped;
 * other apps sharing the database are left out.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

if (fs.existsSync(".env")) process.loadEnvFile(".env");

const url = process.env.DATABASE_URL || process.env.DATABASE_PATH;
const schema = process.env.DATABASE_SCHEMA || "public";
const backupDir = process.env.BACKUP_DIR || path.join(process.cwd(), "backups");
const keep = Number(process.env.BACKUP_KEEP || 14);

if (!url || !/^postgres(ql)?:\/\//.test(url)) {
  console.error("Set DATABASE_URL (or DATABASE_PATH) to a postgres:// URL.");
  process.exit(1);
}

fs.mkdirSync(backupDir, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const target = path.join(backupDir, `web-${stamp}.sql`);

const result = spawnSync(
  "pg_dump",
  ["--no-owner", "--no-privileges", "--table", `${schema}.web_*`, "--file", target, url],
  { stdio: ["ignore", "inherit", "inherit"] },
);
if (result.error || result.status !== 0) {
  console.error(result.error?.message ?? "pg_dump failed. Is pg_dump installed and on PATH?");
  process.exit(1);
}

const files = fs
  .readdirSync(backupDir)
  .filter((file) => file.startsWith("web-") && file.endsWith(".sql"))
  .sort();
for (const file of files.slice(0, Math.max(0, files.length - keep))) {
  fs.rmSync(path.join(backupDir, file));
}
console.log(`Backup written to ${target}`);
