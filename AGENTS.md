# AGENTS.md

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build (also runs TypeScript checks)
- `npm run start` — serve the production build
- `npm run lint` — ESLint

Always run `npm run lint` and `npm run build` before finishing a change. If a dev server is
already running, prefer `npx tsc --noEmit` for a quick typecheck so you do not disturb it.

## Stack notes

- Next.js App Router (Next 16) with `src/`, TypeScript and Tailwind CSS v4.
- Theme tokens live in `src/app/globals.css` under `@theme`. Palette is a white theme with a red
  accent (`brand` = red scale), plus `bg`, `surface`, `line`, `fg`, `muted`. Base font size is
  112.5% (18px) for readability. Reusable classes (`.section`, `.eyebrow`, `.card`, `.btn`,
  `.link-more`, `.glass`, `.reveal`, `.prose-article`) are in the `@layer components` block.
- Visual language is Apple-like: white and `#f5f5f7` bands, `#1d1d1f` ink, Inter only, borderless
  rounded tiles, solid pill buttons, red used sparingly. Avoid gradients, glows and patterns.
- `.reveal` uses CSS scroll-driven animations. Never hide content behind JavaScript: crawlers and
  slow connections must always see it.
- Route groups: `src/app/[locale]/` holds public pages (Header/Footer/bottom bar live in its
  layout); `src/app/admin/` is the CMS and has no public chrome. `src/proxy.ts` (Next 16's
  replacement for `middleware.ts`) redirects `/` to the locale and sets the `x-locale` header.
- i18n is in `src/lib/i18n.ts`: `locales` (`pa`, `hi`, `en`), `getDictionary(locale)` with
  English fallback, and `localizedPath`. Content tables have `_pa` / `_hi` columns; use the
  helpers in `src/lib/types.ts` (`productName`, `postTitle`, …) which fall back to English.
- Icons come from `lucide-react` via `src/components/Icon.tsx`. Brand icons
  (YouTube/Facebook/Instagram/WhatsApp) are inline SVGs there because lucide dropped brand logos.
- Images use `src/components/SmartImage.tsx`: renders `/assets/...` or `/uploads/...` and falls
  back to a red-tinted gradient placeholder when a file is missing (handles pre-hydration
  failures). Do not add jQuery/Bootstrap.
- Do not use emojis in the UI.

## CMS / backend

- PostgreSQL via `pg` in `src/lib/db.ts` (`all` / `get` / `run` helpers accept `?` or `@name`
  params). Connection from `DATABASE_URL` (or `DATABASE_PATH` holding a postgres:// URL); tables
  live in `DATABASE_SCHEMA` (default `public`) with a `web_` prefix, because the schema is shared
  with another app. Never touch tables without the `web_` prefix. Table DDL is in
  `src/lib/db-schema.mjs` (shared with scripts); it runs idempotently on first query, under an
  advisory lock, and seeds empty tables from `seed.ts`. To add a column, add an
  `ALTER TABLE ... ADD COLUMN IF NOT EXISTS` there.
- Scripts: `npm run seed:demo` (demo content via the admin API; `-- --remove` deletes it),
  `npm run db:migrate-sqlite` (one-time copy from the old `data/cms.db`), `npm run db:backup`
  (pg_dump of the web_* tables).
- Data access in `src/lib/cms.ts` (all functions are async; always `await` them);
  request validation in `src/lib/validation.ts`.
- Auth in `src/lib/auth.ts` (HMAC-signed cookie). Credentials come from `ADMIN_USERNAME` /
  `ADMIN_PASSWORD`, secret from `AUTH_SECRET`. Protected pages call `getSession()`; API mutations
  call `guard()` from `src/lib/api.ts`.
- Uploads are written to `UPLOAD_DIR` (default `public/uploads/`) by `src/app/api/upload/route.ts`
  and served by `src/app/uploads/[file]/route.ts`, because `next start` does not serve files added
  to `public/` after the build. SVG uploads are rejected (they can carry script).
- Mutation routes call `revalidateTag(tag, { expire: 0 })`. Do not use the `"max"` profile: it
  serves stale data on the next request, so the admin list shows old content right after a save.
  The `unstable_cache` data cache persists in `.next/` across restarts; after restoring a DB
  backup, clear `.next/cache` (or `.next/dev/cache` in dev).
- Slugs are fixed after creation; renaming an item keeps its URL.
- AI translation: `src/lib/translate.ts` (OpenAI `gpt-6-sol` via `OPENAI_API_KEY`/`OPENAPI`, else
  Claude via `ANTHROPIC_API_KEY`; structured output) + `src/app/api/translate`
  (per-field) and `src/app/api/translate/backfill` (fills missing pa/hi across all content, one item
  per request). Hand-written translations are kept.
- Images: `npm run images:generate` (scripts/generate-images.mjs, `gpt-image-2`) makes the mood/hero
  photos in `public/assets/img`. Only atmosphere images; never generate fake product, team,
  customer or event photos.
- Every public page starts with `PageHero` (`src/components/PageHero.tsx`, `HERO_IMAGES`) or the
  home `Hero`. The header turns transparent over any element with `data-dark-hero`.
- Admin UI is shadcn/ui. Shared pieces live in `src/components/admin/ui.tsx` (`useCollection`,
  `EditorDialog`, `EditorFooter`, `LocalizedField`, `ImageUploader`, `ItemRow`, ...) and
  `src/components/admin/translation.tsx`. New managers should follow `ProductManager.tsx`.
- Leads: `src/app/api/leads` (public POST with honeypot + rate limit, admin GET),
  `src/app/api/leads/[id]` (PATCH status, DELETE). Optional `LEAD_WEBHOOK_URL` forwards leads.
- Public pages that read the DB must set `export const dynamic = "force-dynamic"`.
- API routes must use `export const runtime = "nodejs"`.

## Content

- Business info: `src/lib/site.ts`
- Seed data (used only when a table is empty): `src/lib/seed.ts`
- Shared types + category labels + locale helpers: `src/lib/types.ts`

The original static site is preserved in `legacy/` for reference only.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
