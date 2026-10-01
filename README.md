# ARJAN GILL — Sounds And Light

Website for **Arjan Gill Sounds And Light**, a sound & DJ store and live-sound provider based in
Khamanon, Punjab. Rebuilt from the original Bootstrap/jQuery static site as a modern **Next.js**
application with a built-in headless CMS, three languages and a lead-capture order form.

Live site: [https://arjangillsounds.com](https://arjangillsounds.com)

## Tech stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — white theme with a red accent, large type for older visitors
- **lucide-react** icons
- **SQLite** (`better-sqlite3`) as the content store
- **marked** for blog markdown
- No jQuery, no Bootstrap

## Languages

The site is served at `/pa` (Punjabi, default), `/hi` (Hindi) and `/en` (English).

- The full-screen language chooser appears only on the home page and remembers the choice in the
  `NEXT_LOCALE` cookie, so deep links (e.g. `/pa/product/5`) open straight on the page and the
  chooser never returns once a language is chosen. `src/proxy.ts` redirects `/` to the locale.
- The header has a large three-way switch written in each script: ਪੰਜਾਬੀ | हिन्दी | English.
- Noto Sans Gurmukhi and Noto Sans Devanagari are loaded and get extra line spacing.
- Interface strings live in [`src/lib/i18n.ts`](src/lib/i18n.ts).
- CMS content (products, blog posts, gallery captions) has `_pa` / `_hi` fields and falls back to
  English when a field is empty.
- **Translations need a native-speaker review before launch**, especially event wording
  (wedding, jagrata, akhand path, kirtan). Brand and model names stay in English.

## Public pages

| Route                | Description                                                    |
| -------------------- | -------------------------------------------------------------- |
| `/[locale]`          | Hero, about, brands, services, 6 featured products, packages, stats, reviews, videos, team, order form, FAQ, contact, blog |
| `/[locale]/products` | All products with category and budget filters                  |
| `/[locale]/gallery`  | Filterable photo gallery with lightbox                         |
| `/[locale]/product/[id]` | Product detail, image gallery, specs, enquiry form         |
| `/[locale]/packages` | Ready-made packages                                            |
| `/[locale]/blog`     | Blog index                                                     |
| `/[locale]/blog/[slug]` | Blog post from markdown                                     |
| `/[locale]/areas`    | List of service areas                                          |
| `/[locale]/areas/[city]` | City landing pages (Khamanon, Ludhiana, Chandigarh, …)     |

`sitemap.xml` and `robots.txt` are generated automatically.

## Order form and leads

The order form takes **only a name and a 10-digit phone number** as required fields, with optional
need tiles (Buy Equipment, Book Live Sound, Installation, Repair, Custom Build) and optional
extras (event date, village/city, call time). Submissions are:

1. Saved to the `leads` table.
2. Sent to the shop as an alert — either POSTed to `LEAD_WEBHOOK_URL` (WhatsApp Business API
   provider such as Interakt or Wati, or Zapier/Make) **or** emailed via SMTP (`SMTP_*` +
   `LEAD_EMAIL_TO`). Both can be used together.
3. Shown a confirmation in the visitor's language.

If neither alert is configured the CMS dashboard shows a warning banner, because otherwise nobody
would know a new order arrived. Phone numbers are normalised, so a pasted or autofilled
`+91 98553 27591` or `098553 27591` is stored correctly as `9855327591`.

Spam protection is a hidden honeypot field plus an in-memory rate limit (5 per 10 minutes per IP).
No CAPTCHA.

Every product page has an **Enquire about this product** button (prefills the form) and a
**WhatsApp about this product** button that sends the product name and photo link.

## Admin CMS

Sign in at **`/admin`**. Tabs:

- **Leads** — New / Called / Done, with call and WhatsApp shortcuts.
- **Products** — images, price, price-from (for the budget filter), descriptions and specs in
  English, Punjabi and Hindi.
- **Packages** — ready-made setups with a per-line "what is included" list.
- **Gallery** — images with category and captions in all three languages.
- **Blog** — markdown posts with cover image, per-language content and publish/draft.

### Environment variables

```bash
cp .env.example .env
```

| Variable                       | Default         | Description                                |
| ------------------------------ | --------------- | ------------------------------------------ |
| `ADMIN_USERNAME`               | `admin`         | CMS username                               |
| `ADMIN_PASSWORD`               | `arjangill`     | CMS password — **change this**             |
| `AUTH_SECRET`                  | dev value       | HMAC secret for the session cookie         |
| `DATABASE_PATH`                | `./data/cms.db` | SQLite file location                       |
| `LEAD_WEBHOOK_URL`             | –               | Where new enquiries are POSTed             |
| `SMTP_HOST` / `SMTP_PORT`      | –               | SMTP server for email lead alerts          |
| `SMTP_USER` / `SMTP_PASS`      | –               | SMTP credentials                           |
| `SMTP_FROM`                    | `SMTP_USER`     | From address for lead emails               |
| `LEAD_EMAIL_TO`                | –               | Inbox that receives lead emails            |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | –               | Enable Plausible analytics                 |
| `NEXT_PUBLIC_GA_ID`            | –               | Enable Google Analytics 4                  |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

The database is created and seeded automatically at `data/cms.db` (products, gallery, packages and
a starter blog post). `data/` and `public/uploads/` are gitignored.

> If you had the dev server running before the locale routes were added, **restart it** once so
> Next rebuilds its route manifest (the new `/[locale]/blog/[slug]` route otherwise 404s in dev).

## Images & assets

Seed content references the original `/assets/...` paths. The original `assets/` folder is **not**
in this repository, so those images render as styled placeholders (see `SmartImage`). Copy the
original images into `public/assets/img/` to restore them. Images uploaded through the CMS are
stored in `public/uploads/`.

Suggested new photos (placeholders are already wired up): `hero-stage.jpg`, `abouts.jpg`,
`team/founder.jpg`, `team/bikramjit.jpg`, `team/harpreet.jpg`, `upi-qr.png`.

## Accessibility for older visitors

- 18px base font with an **A- / A+** control in the header (saved to `localStorage`).
- High-contrast dark text on white; no faded greys.
- Buttons are at least 56px tall and full-width on mobile.
- No hamburger: mobile gets a fixed bottom bar with Call, WhatsApp, Directions and Order.
- No hover-only content, no auto-playing carousels, no decorative equaliser animation.
- Every menu item and service has an icon and a label.

## Other features

- **LocalBusiness JSON-LD** (address, hours, phone, geo) for Google.
- **Open now / Closed now** label computed from the opening hours.
- **Get Directions** button that opens Google Maps navigation.
- **PWA manifest** so the site can be installed to the home screen.
- Optional **analytics** via Plausible or GA4 (env driven).

## Project structure

```
src/
  app/
    [locale]/       public pages (Header/Footer/bottom bar layout)
    admin/          CMS login + dashboard
    api/            auth, products, packages, gallery, posts, leads, upload
  components/
    sections/       home page sections
    admin/          CMS UI
  lib/              db, cms data access, auth, i18n, site config, types, seed data
  middleware.ts     locale detection and redirects
legacy/             the original HTML pages, kept for reference
public/             static assets, vcf cards, uploads
```

Business details (address, phones, WhatsApp links, socials, testimonials, client brands, opening
hours, team, service areas) live in [`src/lib/site.ts`](src/lib/site.ts).

> **Deployment note:** the CMS writes to the filesystem (SQLite + uploads), so host this on a Node
> server with a persistent disk (e.g. a VPS, Railway, Fly.io). Serverless platforms with an
> ephemeral filesystem are not suitable without swapping the storage layer.
