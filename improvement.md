# Arjan Gill Sounds — Improvement Plan

**Status:** the site is technically clean and structurally correct. It is also, right now,
**an empty shell wearing a good suit.** Every image is a placeholder, the artist roster is four
names with no content, the "See us live" section has zero videos, the review rating is `null`,
and eight area pages say exactly the same thing with the city name swapped.

That is the real problem. It is not "the design is too simple" — it is that there is nothing
*in* it yet, and the parts that would make it impossible to copy (65 years of shows, a roster of
famous Punjabi artists, 7,000 live events) are the exact parts that are missing.

This document is a systematic plan to fix that, in priority order.

---

## 0. TL;DR — the ten things that matter

| # | Thing | Why it matters | Effort |
|---|---|---|---|
| 1 | **`public/assets/` does not exist** — every logo, hero, team photo, client logo and the favicon renders as a grey placeholder | The site currently looks broken to a first-time visitor | S |
| 2 | **No Open Graph image** | Every WhatsApp / Facebook share is a bare grey link. In Punjab, WhatsApp *is* the distribution channel | S |
| 3 | **Artists is empty** — 4 names, no bio, no shows, no photos, no video | This is the single biggest differentiator and it is a blank page | L |
| 4 | **No Product / FAQ / Event / Video structured data** | You have the content (6 FAQs are already written); Google and AI assistants just can't see it | M |
| 5 | **Area pages are 24 duplicates** | Thin duplicate content — actively harmful, not neutral | M |
| 6 | **Products routed by numeric ID** (`/product/17`) though a `slug` column already exists | Throwing away the highest-value keyword real estate you have | S |
| 7 | **No review proof anywhere** (`googleReviews.rating` is `null`) | Trust is the whole sale in this business | M |
| 8 | **`force-dynamic` on every page** | Every visit re-renders and re-queries SQLite. On rural 3G this is the difference between a lead and a bounce | M |
| 9 | **No AI-answer strategy at all** — no `llms.txt`, no entity graph, no answer-first content | Buyers increasingly ask ChatGPT/Gemini "best sound system for wedding in Punjab" and you are not in that answer | M |
| 10 | **Nothing on the site is unique** | Any web agency can rebuild this in a week. Section 10 fixes that | L |

---

## 1. The framework: The Signal Chain

A website for a sound company should be judged the way you'd judge a sound system: as a signal
chain. A weak link anywhere kills everything downstream, and no amount of power at the amp fixes
a bad source.

```
SOURCE  →  GAIN  →  MIX  →  AMP  →  OUTPUT  →  MONITOR
```

| Stage | Web meaning | The question it answers | Current |
|---|---|---|---|
| **1. SOURCE** | Foundation: assets, performance, correctness | "Does it load, look real, and work?" | 4/10 |
| **2. GAIN** | Proof: evidence you are who you say | "Why should I believe you?" | 2/10 |
| **3. MIX** | Depth: content architecture, the things only you can say | "Is there anything here?" | 3/10 |
| **4. AMP** | Conversion: turning a visitor into a phone call | "How do I actually hire you?" | 6/10 |
| **5. OUTPUT** | Distribution: SEO, AI answers, social, WhatsApp | "How does anyone find this?" | 4/10 |
| **6. MONITOR** | Measurement and operations | "Is any of this working?" | 2/10 |

**Rule of the chain: never boost a later stage before an earlier one is clean.** There is no point
doing advanced SEO (stage 5) on pages whose images are all placeholders (stage 1) and which contain
no evidence (stage 2). Work the chain in order. The roadmap in section 11 does exactly that.

---

## 2. Stage 1 — SOURCE: make it real

### 2.1 The assets are missing. All of them.

`public/` contains only `DS0B.vcf`, `HARPREETSINGH.vcf`, `manifest.webmanifest`, `vickyscan.jpg`
and an empty `uploads/`. There is **no `public/assets/` directory**. That means every one of these
is currently rendering the red-tinted `SmartImage` fallback:

- `src/components/sections/Hero.tsx:8` → `/assets/img/hero-stage.jpg` — the hero background
- `src/app/layout.tsx` → `/assets/img/AG%20LOGO.jpg` — the favicon and Apple touch icon
- `src/lib/site.ts` → 10 brand logos (`clients`), 3 team photos, 5 testimonial avatars, `upiQr`
- `src/components/LocalBusinessSchema.tsx:36` → `${site.url}/assets/img/logo.png` — **a 404 inside
  your structured data.** Google rejects `LocalBusiness` entries whose `image` doesn't resolve.

The `SmartImage` fallback is good engineering — it fails gracefully instead of showing broken
icons. But it was built as a safety net, not as the actual design. Right now it *is* the design.

**Action:** produce a real asset set before anything else.

| Asset | Spec | Notes |
|---|---|---|
| Logo | SVG + 512px PNG | Used in header, schema, favicon, OG |
| Favicon set | 32/180/192/512 | Replace the `.jpg` icon — JPEGs make poor favicons |
| Hero | 2400×1350 AVIF + WebP, < 180 KB | Night shot of a real stage with your rig, crowd visible |
| Brand logos ×10 | SVG or transparent PNG, uniform optical height | Get these from each brand's press kit |
| Team ×3 | 1000×1000, consistent lighting/background | Founder photo is your strongest trust asset |
| Testimonials ×5 | 200×200 | Or drop the avatars and use initials — better than placeholders |
| UPI QR | PNG, generated from the real VPA | Currently missing entirely |
| OG image | 1200×630 | See 2.3 |

### 2.2 Images are unoptimised `<img>` tags

`SmartImage` renders a raw `<img>` with no `width`/`height`, no `srcset`, no `sizes`, and no
modern format negotiation. `next/image` is not imported anywhere in `src/`.

Consequences on a 3G Android phone in Khamanon — which is the actual median visitor:
- **Cumulative Layout Shift**: no intrinsic dimensions means everything jumps as images load
- **Largest Contentful Paint**: the hero ships a full-size JPEG to a 360px screen
- No AVIF/WebP, no responsive sizes, no blur placeholder

**Action:** keep `SmartImage`'s fallback logic but rebuild it on top of `next/image`:

```
SmartImage
  ├─ src missing or errored → existing gradient placeholder (keep this, it's good)
  └─ src present            → <Image fill sizes={...} placeholder="blur" />
```

Add to `next.config.ts`:

```ts
images: {
  formats: ["image/avif", "image/webp"],
  deviceSizes: [360, 414, 640, 828, 1080, 1440, 1920],
}
```

`/uploads/*` served from the local filesystem works with `next/image` unchanged, so the CMS flow
is unaffected.

### 2.3 Open Graph: the single highest-ROI fix on this list

There is no `opengraph-image.tsx` anywhere in `src/`, and `metadata.openGraph` in
`src/app/layout.tsx` has no `images` key. Every link shared on WhatsApp, Facebook or Instagram
renders as a grey rectangle with a URL.

For a business whose customers find it through WhatsApp forwards, this is the most expensive
missing 40 lines of code in the project.

**Action:**
1. `src/app/opengraph-image.tsx` — a static branded 1200×630 default.
2. **Dynamic OG per entity** using Next's `ImageResponse`:
   - `src/app/[locale]/artists/[slug]/opengraph-image.tsx` → artist photo + name + "Sound by Arjan Gill"
   - `src/app/[locale]/product/[slug]/opengraph-image.tsx` → product photo + model + price band
   - `src/app/[locale]/blog/[slug]/opengraph-image.tsx` → cover + title
3. Add `twitter: { card: "summary_large_image" }` to root metadata.

A shared artist page that unfurls with the artist's face and your name under it is free marketing
every time an organiser forwards it.

### 2.4 Missing route conventions

None of these exist: `not-found.tsx`, `error.tsx`, `global-error.tsx`, `loading.tsx`.

A wrong URL currently gets the raw Next.js 404. Add a branded 404 inside `[locale]/` that offers
the phone number, WhatsApp and a link to products — a lost visitor should still be able to call.

### 2.5 Caching: `force-dynamic` everywhere

Every public page declares `export const dynamic = "force-dynamic"`. The AGENTS.md rule says
"public pages that read the DB must set it" — that was true before, but it means **nothing is ever
cached**. Product and artist content changes maybe weekly.

**Action:** move to tag-based ISR.

```ts
// instead of force-dynamic
export const revalidate = 3600;
// and in cms.ts write paths:
revalidateTag("products");   // after create/update/delete
```

Wrap each `list*` in `unstable_cache` with a tag, and call `revalidateTag` from the API mutation
routes. Editors still see changes instantly; visitors get a cached HTML response. On a rural
connection this is worth more than any amount of JS tuning.

### 2.6 Security and hardening

- `src/app/[locale]/blog/[slug]/page.tsx` pipes `marked` output straight into
  `dangerouslySetInnerHTML` with no sanitiser. Content is admin-authored so the blast radius is
  small, but add `isomorphic-dompurify` — it costs nothing and closes the hole if admin
  credentials ever leak.
- `next.config.ts` sets no security headers. Add `Strict-Transport-Security`,
  `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and a CSP.
- No privacy policy page, but the lead form collects name + phone. Under India's **DPDP Act 2023**
  you need a notice at the point of collection and a published policy. Add
  `/[locale]/privacy` and a one-line consent note under the form.
- The SQLite file has no backup story. A nightly `VACUUM INTO` to a timestamped file plus offsite
  copy is ~10 lines and protects the entire lead history.

---

## 3. Stage 2 — GAIN: proof

Nobody in Punjab books ₹2 lakh of sound off a website because the copy says "Quality". They book
because they saw the rig at a cousin's wedding, or because the site showed them a show they
recognise. Right now the site asserts everything and proves nothing.

### 3.1 The numbers are unbacked

`src/lib/site.ts` claims 1,500 happy clients, 7,000 live shows, 10 brands, founded 1960. The Hero
independently hardcodes `65+ / 7000+ / 1500+` (`src/components/sections/Hero.tsx`) — two sources
of truth that will drift.

Claims like these are worth nothing as numbers and a great deal as **evidence**:

- 7,000 shows → publish a **show archive**. Even 60 entries with date, venue, city, artist and one
  photo turns an unverifiable boast into a browsable body of work — and into 60 indexable pages.
- 10 brands → show the dealership certificates, not just logos.
- Since 1960 → a **timeline**: the shop in 1960, the first amplifier built, the first big show,
  the first artist tour. This is a moat no competitor can fake.

**Action:** single-source the stats in `site.ts` and have `Hero` read from it. Then start replacing
each number with the evidence behind it.

### 3.2 Reviews are switched off

`googleReviews = { rating: null, count: null }`. The component handles the null correctly and hides
the block — which was the right call, but it means the highest-trust element on any local business
site is simply absent.

**Action:**
1. Claim / verify the **Google Business Profile** if not already done. This is more important than
   the website for local discovery.
2. Fill in the real rating and count. Never invent them.
3. Build a review engine: after every completed show, a WhatsApp message with a one-tap Google
   review link. Target 100+ reviews. This single loop outperforms most on-page SEO work.
4. Once real, expose `AggregateRating` in structured data (section 7.3) — **only** with genuine
   numbers; fake review markup earns a manual penalty.

### 3.3 Testimonials are thin

Five one-line quotes, avatars all missing. "Ghaint Sound 👌👌" is charming and genuinely
Punjabi — keep it — but it doesn't carry a purchase decision.

**Action:** upgrade to **case studies**. Three or four is enough:
- *Wedding, 800 guests, Sirhind* — what was booked, what was set up, photos, what the family said
- *Gurdwara install, Fatehgarh Sahib* — before/after, coverage problem solved, cost band
- *Artist night, Ludhiana* — rig list, crowd size, video clip
- *School auditorium* — the brief, the constraint, the outcome

Each becomes a page, a proof asset, and an SEO target simultaneously.

### 3.4 Video is the missing medium

`youtubeVideos` is an empty array, so "See us live" renders an empty section. You have a YouTube
channel. Sound is an audio-visual product being sold entirely through still text.

**Action:**
- Populate `youtubeVideos` immediately (cheapest win in this document).
- Use facade embeds (thumbnail + play button that swaps in the iframe on click) — a real YouTube
  iframe costs ~600 KB before the user asks for anything.
- Add `VideoObject` schema (section 7.3) — video results are heavily favoured for
  "sound system" queries.
- Put a video on the artist pages, the packages, and the hero.

---

## 4. Stage 3 — MIX: content architecture

### 4.1 The area pages are 24 copies of the same page

`src/app/[locale]/areas/[city]/page.tsx` renders, for every city, the identical
`t.services.items` list. Only the heading changes. 8 cities × 3 locales = **24 near-identical
pages**, all in the sitemap.

This is the classic "local SEO doorway page" pattern, and Google has penalised it for a decade.
It is not neutral — it dilutes the whole domain.

**Action:** either cut it to one honest "Areas we serve" page, or make each city page genuinely
local. A real city page contains:

- **Shows we've done there** — venue names, dates, photos (pull from the show archive)
- **Local landmarks / venues** you've worked: palaces, marriage halls, gurdwaras by name
- **Distance and travel** from Khamanon, and whether transport is included at that distance
- **A local testimonial** from someone in that city
- **City-specific FAQ** — "Do you cover Ludhiana on a Saturday in December?"
- **The dealers or partners** you work with there

If you cannot write 300 genuinely city-specific words, **that city should not have a page.**
Four real city pages beat eight fake ones, every time.

### 4.2 Products are routed by database ID

Routes are `/[locale]/product/[id]` → `/pa/product/17`. But `products.slug` already exists in the
schema (`src/lib/db.ts`) and on the `Product` type — it is populated and never used for routing.

`/pa/product/17` tells Google nothing. `/pa/product/ahuja-dpa-370-amplifier` tells it everything.

**Action:** switch the route to `[slug]`, keep `[id]` as a permanent 301 redirect so existing
WhatsApp-shared links keep working. Same for a future `/packages/[slug]`.

### 4.3 The product catalogue is too shallow to rank or to sell

Three categories (`amplifier`, `mixer`, `manufactured`) and a flat list. A buyer comparing
amplifiers cannot answer a single question they actually have.

**Action — richer product model:**

| Field | Why |
|---|---|
| `brand` (structured, not free-text `company`) | Enables `/brands/ahuja` hub pages — high-intent traffic |
| `useCase[]` (wedding / gurdwara / DJ / school / studio) | The way customers actually shop |
| `coverage` (people / area) | "Will this fill a 500-person hall?" is *the* question |
| `inStock` / `availability` | Required for valid `Offer` schema |
| `warrantyMonths` | Trust, and a schema field |
| `specs` as key–value pairs, not one text blob | Enables comparison tables and rich results |
| `relatedIds[]` / `worksWith[]` | Cross-sell: an amp needs speakers and cable |
| `rentalPricePerDay` | Rental is a listed service with no pricing surface at all |

Then build:
- **Comparison view** — tick 2–3 products, see specs side by side
- **Brand hub pages** — `/[locale]/brands/[brand]`, one per authorised brand
- **Use-case landing pages** — "Sound system for a gurdwara", "DJ setup for a wedding"

### 4.4 Services are six cards with no pages behind them

`src/lib/site.ts` defines six services; all six link to `#order` or `/products`. There is no
page for Installation, Repair, Manufacturing or Rental.

**Manufacturing is the most under-sold thing on this site.** You build custom cabinets, line
arrays, monitors and flight cases. That is a *manufacturer*, not a shop — and it is nowhere except
one card and a product category.

**Action:** give each service a real page (`/[locale]/services/[slug]`) with process, pricing
bands, photos, FAQs and its own `Service` schema. Manufacturing deserves the fullest treatment:
the workshop, the build process, materials, tuning, past custom builds, lead times.

### 4.5 The blog has no plan

The infrastructure is good (markdown, 3 locales, cover images, published flag). There is no
content strategy.

**Action:** write to the questions customers actually ask. Ten posts that would each rank:

1. Wedding sound system cost in Punjab — a real price breakdown by guest count
2. How many watts do you need for 500 / 1000 / 2000 people
3. Choosing an amplifier: Ahuja vs Yamaha vs Crown for Indian conditions
4. Gurdwara sound: why speech intelligibility beats loudness
5. DJ setup checklist for a Punjabi wedding
6. Renting vs buying sound equipment — the break-even point
7. How to protect an amplifier from voltage fluctuation and monsoon humidity
8. What a live sound rider means and how to read one
9. Behind the build: how we manufacture a bass cabinet
10. The 1960 story — 65 years of sound in Khamanon

Write them **Punjabi-first**. English-first-then-translate reads like a translation, and your
primary audience reads Punjabi.

### 4.6 Translation quality

The `pa`/`hi` dictionaries carry an explicit warning in `src/lib/i18n.ts` that a native speaker
should review them. That review is still outstanding and it is a launch blocker for the two
locales that matter most. Budget for a professional Punjabi copy pass over the entire dictionary —
not just correctness, but *register*: the current Punjabi reads like translated English.

Also: `hreflang` is missing `x-default` (section 7.2).

---

## 5. Stage 4 — AMP: conversion

This stage is the strongest part of the site already. Call, WhatsApp, bottom bar, floating
actions, honeypot, rate limiting, lead capture, phone normalisation — all correct.

### 5.1 The gaps

**Lead alerts are still off.** `leadAlertsConfigured()` returns false until SMTP or a webhook is
set, and the admin shows the warning banner. Until that's configured, **every lead sits in SQLite
and nobody knows.** This is the highest-severity open item in the whole project and it needs
credentials, not code.

Recommended: WhatsApp Business API (Interakt / Wati / Gupshup) via `LEAD_WEBHOOK_URL`, so a new
enquiry lands in the same app the team already checks 200 times a day. Email is the fallback.

**No auto-reply to the customer.** They submit and get a thank-you screen. Send an instant
WhatsApp: "Received — Bikramjit will call you within 2 hours. Meanwhile here's our catalogue."
Response speed is the entire competitive game in local services.

**No lead export or follow-up workflow.** `LeadManager` has `tel:` and `wa.me` links (good) but no
CSV export, no notes/history, no follow-up date, no owner assignment, no source attribution.

**No abandoned-enquiry recovery.** If someone opens the form and leaves, nothing happens.

### 5.2 Conversion additions worth building

- **Quote builder** — pick equipment/package + date + city, get an instant indicative price range
  and a WhatsApp-able summary. The single strongest lead magnet available to this business.
- **Date availability check** — "Is 14 December free?" Answer live from a simple bookings table.
- **Callback scheduler** with real time slots rather than "Morning / Evening".
- **Sticky price anchor on product pages** — "Call for best price" is fine as a policy but a
  *band* ("₹18,000–24,000") converts far better than nothing.
- **Exit-intent / scroll-depth WhatsApp nudge** on mobile, used once, not aggressively.
- **Trust strip near every CTA** — years, warranty, authorised-dealer, GST invoice.

### 5.3 Accessibility and the real device

Your median visitor is on a 4–5 year old Android, a 3G/patchy-4G connection, with Punjabi as first
language and possibly limited reading fluency.

- Base font is already 18px — good, keep it.
- `t.actions.listen` exists in the dictionary but nothing uses it. **Ship it**: a text-to-speech
  button on key pages, in Punjabi. Genuinely differentiating and genuinely useful here.
- Run a WCAG 2.1 AA pass: the red `#b91c1c` on white is fine, but check red-on-dark in the Artists
  section and white-on-hero-image contrast.
- Test on a real ₹8,000 Android over throttled 3G before calling anything done.

---

## 6. Stage 5 — OUTPUT: maximising search **and AI answers**

This section is split in two on purpose, because they are no longer the same job.

- **SEO** = being ranked in a list of blue links.
- **AEO / GEO** (Answer / Generative Engine Optimisation) = being **the source an AI cites** when
  someone asks ChatGPT, Gemini, Perplexity, Copilot or Google's AI Overview
  *"who does sound for Punjabi singers"* or *"best DJ sound shop near Fatehgarh Sahib"*.

The second is where this business has an unfair advantage and zero current presence. An AI answer
engine wants **facts, entities and structure**. You have 65 years of facts, a roster of named
famous entities, and thousands of real events. Almost nobody in this market has that. Nobody in
this market is formatting it for machines either.

### 6.1 Technical SEO — current state

| Item | State | Action |
|---|---|---|
| `sitemap.xml` | Works, 159 URLs | Add per-entry `alternates.languages`; split when > 1,000 URLs |
| `robots.txt` | Correct, blocks `/admin` + `/api` | Add explicit AI-crawler policy (6.6) |
| Canonicals | Present on every page | Good |
| `hreflang` | `pa`/`hi`/`en` mapped | **Missing `x-default`** — add, pointing at `/pa` |
| Titles/descriptions | From the dictionary | Generic and duplicated across locales; needs per-page authored copy |
| Structured data | **2 blocks only** | Major gap — see 6.3 |
| OG / Twitter images | **None** | See 2.3 |
| Breadcrumbs | **None** (UI or schema) | Add both |
| Core Web Vitals | Unmeasured, likely poor LCP/CLS | See 2.2, 2.5 |
| URL quality | `/product/17` | Switch to slugs (4.2) |
| Internal linking | Sparse | See 6.5 |
| 404 handling | Default Next.js | Branded 404 |
| `dateModified` surfaced | Only in sitemap | Put it in schema + visibly on articles |

### 6.2 Keyword and content architecture

Stop thinking "pages" and start thinking **entity × intent matrix**. Three axes:

```
SERVICE          ×   PLACE              ×   OCCASION
live sound           Khamanon               wedding
DJ setup             Fatehgarh Sahib        jagrata
installation         Sirhind                kirtan / gurdwara
rental               Ludhiana               concert / artist night
repair               Patiala                school function
manufacturing        Chandigarh             corporate / conference
retail               Morinda, Ropar         mela / sports event
```

You do **not** want a page for every cell — that is exactly the doorway-page trap from 4.1. You
want:

- **Hub pages** for each service (4.4) and each occasion — deep, genuinely written, 1,000+ words
- **Proof pages** — shows, case studies, artists — that naturally contain the place names
- **Only the city pages you can genuinely fill** (4.1)

Occasion pages are the biggest untapped intent: *"jagrata sound system"*, *"wedding DJ Punjab"*,
*"gurdwara sound system installation"* are what people actually type, and you have nothing
targeting them.

### 6.3 Structured data — the full spec

Currently there are exactly two `ld+json` blocks in the entire codebase:
`LocalBusinessSchema` and the artist `Person` block. Here is the complete set to build. This is
the **single highest-leverage work for both Google and AI engines**, because it converts your
content into machine-readable facts.

Build a `src/lib/schema.ts` with one typed builder per type, and render via a shared
`<JsonLd />` component.

| Schema | Where | Notes |
|---|---|---|
| `Organization` + `LocalBusiness`/`ElectronicsStore` | Site-wide | **Fix the broken `image`.** Add `foundingDate: 1960`, `founder`, `areaServed[]`, `hasMap`, `currenciesAccepted: INR`, `paymentAccepted`, `knowsLanguage: [pa, hi, en]`, `slogan` |
| `WebSite` + `SearchAction` | Root | Enables sitelinks search box |
| `BreadcrumbList` | Every non-home page | Visible breadcrumbs too |
| `Product` + `Offer` | Product pages | `brand`, `sku`, `availability`, `priceCurrency: INR`, `priceRange`. Use `AggregateOffer` when you only publish a band |
| `ItemList` | Products, artists, gallery indexes | Helps carousels |
| `FAQPage` | Home + service pages | **6 Q&As already written in `i18n.ts` and unused for schema** — free win |
| `Service` | Each of the 6 services | `serviceType`, `areaServed`, `provider`, `hasOfferCatalog` |
| `Event` / `MusicEvent` | Show archive + artist pages | Massive, under-used surface — see section 9 |
| `Person` / `MusicGroup` | Artist pages | Currently `Person` only; add `sameAs` to their Spotify/YouTube/Instagram/Wikipedia — **this is what links you to a known entity in the AI's knowledge graph** |
| `VideoObject` | Every embedded video | `thumbnailUrl`, `uploadDate`, `duration`, `contentUrl` |
| `ImageObject` | Gallery items | With real captions |
| `Review` / `AggregateRating` | Testimonials | **Only with verified real data** |
| `HowTo` | Guide blog posts | e.g. "How to size a sound system" |
| `Article` / `BlogPosting` | Blog | With `author`, `datePublished`, `dateModified`, `inLanguage` |
| `OfferCatalog` | Packages page | Each package as an `Offer` |

**Entity linking is the part most people skip and it matters most for AI.** Use consistent
`@id` values across the site so the graph connects:

```
https://arjangillsounds.com/#organization
https://arjangillsounds.com/#localbusiness
https://arjangillsounds.com/pa/artists/tarsem-jassar#person
```

Then `Event.performer → #person`, `Event.organizer → #organization`,
`Product.brand → Brand @id`. That turns a pile of pages into a **knowledge graph an AI can
traverse and cite**.

### 6.4 Local SEO

For a business like this, off-site local signals outweigh almost all on-page work.

1. **Google Business Profile** — the highest-value asset you own. Complete every field, post
   weekly, upload show photos, enable messaging, answer questions, use the Products section.
2. **NAP consistency** — name, address, phone identical everywhere, matching
   `src/lib/site.ts` exactly. Any variation splits your local authority.
3. **Citations** — JustDial, IndiaMART, Sulekha, Yellow Pages India, TradeIndia, Facebook,
   Apple Maps, Bing Places.
4. **Opening hours are currently placeholders** (Mon–Sat 9–8, Sun 10–2 in `site.ts`). These feed
   both the schema and the live "Open now" indicator. **Wrong hours actively damage trust and
   local ranking.** Confirm the real ones.
5. **Two phone numbers, two roles** (Bikramjit: equipment, Harpreet: bookings) — keep them
   distinct in schema via `contactPoint` with `contactType`.
6. **Local backlinks** — Punjabi music blogs, event-management directories, artist sites,
   venue sites, the local press. An artist's site linking to "Sound by Arjan Gill" is worth
   more than a hundred directory listings.

### 6.5 Internal linking

Currently pages are mostly islands. Build deliberate paths:

```
Artist page  → the shows we did with them → the package used → the products in it
Product page → the shows it was used at   → the artists      → related products
City page    → shows in that city         → artists who played there
Blog post    → the products/services it discusses
```

Every one of these links is a relevance signal *and* a genuinely useful navigation path. This is
also exactly the structure an AI crawler needs to establish that your entities are related.

### 6.6 AI / Generative Engine Optimisation (AEO / GEO)

This is the part almost no local business has done. Eight moves, in order of value.

**1. `llms.txt` — a machine-readable brief.**
Serve `/llms.txt` (a Markdown file describing the business in plain, factual, citable prose) plus
`/llms-full.txt` with the fuller version. State plainly: who you are, since when, where, what you
sell, what you manufacture, which brands you're authorised for, which artists you've worked with,
which areas you serve, how to contact you. Answer engines increasingly read this directly.

**2. Explicit AI crawler policy in `src/app/robots.ts`.**
Right now `userAgent: "*"` allows everything, which is the outcome you want — but be explicit, so
the intent survives future edits:

```ts
rules: [
  { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
  { userAgent: ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended",
                "Applebot-Extended", "CCBot", "Bingbot"],
    allow: "/", disallow: ["/admin", "/api"] },
],
```

Blocking these is a choice to be invisible in AI answers. For a business trying to be discovered,
allow them.

**3. Answer-first content structure.**
LLMs extract and cite **self-contained, factual passages**. Restructure content so the answer
comes first and the elaboration after:

> **How much does a wedding sound system cost in Punjab?**
> A wedding sound setup in Punjab typically costs ₹15,000–₹60,000 per day depending on guest
> count. For 500 guests you need roughly 4,000–6,000 watts. Arjan Gill Sounds, in Khamanon,
> Fatehgarh Sahib, has supplied wedding sound across Punjab since 1960.
>
> *(then the detail)*

Every page should have a short, quotable "the answer" block near the top. Bury the answer at the
bottom and you will not be cited.

**4. Publish facts a machine can lift.**
A compact "Quick facts" table on the home, about and key service pages:

| | |
|---|---|
| Founded | 1960 |
| Founder | S. Arjan Singh Gill |
| Location | Khamanon, Fatehgarh Sahib, Punjab 141801 |
| Services | Live sound, retail, installation, repair, manufacturing, rental |
| Areas served | Punjab, Chandigarh, North India |
| Languages | Punjabi, Hindi, English |
| Authorised brands | Ahuja, Yamaha, Shure, Sennheiser, AKG, Allen & Heath, Soundcraft, JTS, Lexicon, Aerons |

Tables are disproportionately easy for models to parse and reproduce accurately.

**5. Original data = citation bait.**
AI engines preferentially cite **primary sources with data nobody else has**. You can publish
things literally no one else can:

- **The Punjab Wedding Sound Cost Index** — real price bands by guest count, updated annually
- **A wattage/coverage calculator** with your actual field data behind it
- **65 years of equipment reliability notes** — what survives Punjab heat, dust and voltage swings
- **A public show archive** with dates, venues and artists

Any one of these gets cited by an AI answering a question in this niche, because there is no
competing source.

**6. Entity disambiguation — make yourself a *known thing*.**
Models resolve entities, not strings. Strengthen the entity "Arjan Gill Sounds and Light":

- Consistent naming everywhere (`site.fullName` — never a variant)
- Rich `sameAs` on Organization: YouTube, Facebook, Instagram, GBP, JustDial, IndiaMART
- **A Wikidata item** for the business, linked via `sameAs`. Cheap, and it is a primary grounding
  source for several models.
- `sameAs` on **every artist**, pointing to their Wikipedia/Wikidata/Spotify/YouTube. Linking your
  entity to already-known entities is the fastest way into the graph.

**7. Feed the corpora, not just the site.**
Much of what an AI knows comes from outside your domain:
- **YouTube with real transcripts** — your channel is an under-used, heavily-crawled asset
- **Answer the actual questions** on Quora and Reddit (r/india, r/punjab), honestly and
  non-spammily
- **Google Business Profile Q&A** — seed and answer the real questions
- **Press and interviews** — a 65-year family sound business with a famous-artist roster is a
  story a Punjabi outlet will run. Earned coverage is grounding data.

**8. Bing / IndexNow.**
Copilot and several assistants are grounded on the Bing index. Submit to **Bing Webmaster Tools**
and wire up **IndexNow** so new artists, shows and products are pushed the moment they're
published. Trivial to implement, and it is the fastest path into AI answers.

### 6.7 How to measure AI visibility

You cannot manage this without tracking it. Monthly, run a fixed prompt set across ChatGPT,
Gemini, Perplexity and Copilot:

- "Best sound system shop in Punjab"
- "Who provides sound for Punjabi singers' live shows"
- "DJ equipment shop near Fatehgarh Sahib"
- "Wedding sound system cost Punjab"
- "Where to buy Ahuja amplifier in Punjab"
- "Custom speaker manufacturer Punjab"

Record: are you mentioned, are you cited with a link, is the information correct. That is your
AEO scoreboard. Also watch referral traffic from `chatgpt.com`, `perplexity.ai` and
`gemini.google.com` in analytics — treat it as its own channel.

---

## 7. Stage 6 — MONITOR: measurement and operations

`src/components/Analytics.tsx` supports Plausible and GA4, both gated behind env vars that are
currently unset. So there is **no measurement at all**.

### 7.1 Turn it on and instrument the things that matter

Page views are almost worthless here. Track the actions that correlate with revenue:

| Event | Why |
|---|---|
| `call_click` (by location: hero / bottom bar / product / area) | Your primary conversion. Tells you which surface earns calls |
| `whatsapp_click` (by context) | Likely your *actual* highest-volume conversion |
| `lead_submit` (by need type, locale, product) | Which category and which language converts |
| `directions_click` | In-store intent |
| `vcf_download` | High intent — they're saving your number |
| `product_view` → `enquiry` funnel | Which products create demand |
| `artist_view` → `booking_enquiry` | Proves whether the artist line works |
| `locale_switch` | Are people landing in the wrong language? |
| `video_play` | Is the video worth producing more of? |

Plausible is the right choice: lightweight, no cookie banner needed, and it won't tax a 3G
connection.

### 7.2 Operational gaps in the CMS

The admin is solid for CRUD. It is missing everything around *running* the business:

- **Per-entity SEO fields** — meta title, meta description, OG image, image alt text. Right now
  every product page inherits a generic description from the dictionary.
- **Image alt text** — no field anywhere. Accessibility *and* image SEO.
- **Lead workflow** — status is `new`/`called`/`done` only. Add notes, follow-up date, owner,
  outcome, quoted value, and CSV export.
- **Show archive manager** — the new content type proposed in 3.1 and section 9.
- **Bookings/availability** — which dates are held.
- **Preview before publish** and an audit log of who changed what.
- **Bulk image upload** for gallery and artist photos — one at a time will not survive real use.
- **Database backups** — currently none.

### 7.3 Definition of "working"

Baseline these now, review monthly:

| Metric | Now | 6-month target |
|---|---|---|
| Google reviews | unknown / not surfaced | 100+, 4.6+ |
| Organic sessions/month | 0 measured | 3,000 |
| Leads/month from site | unmeasured | 60 |
| WhatsApp clicks/month | unmeasured | 250 |
| Indexed pages | ~159 | 300+, all genuinely distinct |
| LCP on mobile 3G | unmeasured | < 2.5 s |
| AI prompt set mentions | ~0 / 6 | 4 / 6 |
| Artist profiles complete | 0 / 4 | 20+ |
| Shows in archive | 0 | 100+ |

---

## 8. The Artists Engine

**This is the most important section in the document.** You said artists are a big one — you've
worked with famous artists and you book shows for them. That is not a section of the website. It
is **a second business** that is currently represented by four names with no content.

### 8.1 What exists today

`seedArtists` in `src/lib/seed.ts` is four names — Tarsem Jassar, Kanwar Grewal, Resham Singh
Anmol, Hardeep Grewal — with no bio, no events, no photos, no videos. The `artists` table supports
all of it (`bio`, `photos`, `events`, `videos`, `featured`, `published`), the admin can edit it,
and the pages render it. The machine is built and switched off.

So the Artists page today shows four grey squares with initials. For the asset you say is your
biggest differentiator, that's the whole story.

### 8.2 The strategic reframe

Right now artists are positioned as **social proof for the sound business**: "look who we've worked
with." That undersells it badly. If you also *book shows for artists*, then you are running two
businesses with two completely different customers:

| | Business A: Sound | Business B: Artist booking |
|---|---|---|
| Customer | Families, gurdwaras, schools, organisers | Event organisers, promoters, venues, colleges |
| They want | Equipment, a rig, an install | **An artist, on a date, in a budget** |
| Deal size | ₹15k–₹2L | ₹2L–₹25L+ |
| Current site support | Good | **Essentially none** |

Business B has a far higher deal size and is nearly invisible on the site. It also feeds Business A
— if you book the artist, you supply the sound.

The site should make both paths explicit from the home page.

### 8.3 The artist data model needs to grow

Current `Artist` type is: name, role, bio, image, photos, events, videos, featured, published.
For a booking business, add:

| Field | Why |
|---|---|
| `bookable: boolean` | Are you an agent for them, or just "we did their sound"? **Be scrupulously honest here** — see 8.8 |
| `genre[]` | Sufi / folk / pop / rap / devotional / bhangra — the primary filter an organiser uses |
| `languages[]` | Punjabi / Hindi / English |
| `budgetBand` | "₹2–5L" style range, never an exact fee |
| `eventTypes[]` | Wedding / college fest / mela / religious / corporate / private |
| `crewSize`, `travelFrom` | Logistics an organiser must plan around |
| `riderUrl` / structured rider | Technical requirements — see 8.6 |
| `sameAs[]` | Spotify, YouTube, Instagram, Wikipedia, Apple Music — **critical for AI entity linking** |
| `monthlyListeners` / `subscribers` | Evidence of pull |
| `availability` | Even coarse — "booking for Dec–Feb" |
| `managementNote` (private) | Internal only |
| `firstWorkedYear` | "We've done their sound since 2016" is a strong claim |

And a proper **`shows` table** — this is the big one:

```
shows: id, title, date, venue, city, area_slug,
       artist_ids[], package_id, crowd_size,
       photos[], videos[], caption/case-study,
       equipment_used[], published, featured
```

One table unlocks: the show archive (3.1), real city pages (4.1), artist tour histories,
`Event` schema at scale, and proof for the "7,000 shows" claim. **Build this table.**

### 8.4 What an artist page should contain

Currently: photo, name, role, bio, event list, videos, photos, generic CTA.

It should read like a **press kit an organiser can act on**:

1. **Hero** — full-bleed live shot, name, genre tags, "Booking enquiries" button
2. **The pull** — followers, monthly listeners, biggest crowd played, notable venues
3. **Video first** — 2–3 live clips, not studio videos. Organisers book on live energy.
4. **Tour history** — every show from the `shows` table: date, venue, city, crowd size, photos.
   *This is the proof and it is also an enormous SEO surface.*
5. **What we provide** — the rig you run for this artist, in specifics. This is where Business B
   sells Business A.
6. **Rider summary** — stage size, power, monitors, channel count, crew (see 8.6)
7. **Budget band + availability** — bands, not numbers
8. **Organiser testimonials** — from people who booked this artist through you
9. **Related artists** — "organisers who booked X also considered Y" keeps them on-site
10. **Booking form bound to this artist** — pre-filled with artist, asking date, city, venue,
    expected crowd, budget band. Not the generic `#order` form.
11. **Gallery** and **press mentions**

### 8.5 The artists index needs to become a directory

A flat 4-column grid doesn't scale past ~12 artists and doesn't help an organiser choose.

Add: filter by **genre**, **event type**, **budget band**, **language**, **availability**; sort by
popularity; a search box; and a clear split between *"Artists we've provided sound for"* and
*"Artists you can book through us"*.

### 8.6 The rider / stage-plan generator — a genuine industry first

No competitor in this market has this. When an organiser books an artist, the single most painful
document is the technical rider: what the stage must be, how much power, how many monitors, what
channels, what crew.

Build a tool that, given an artist and a venue size, **generates a printable rider and stage plan
PDF** — from your own equipment data, with your logo on it.

This does three things at once:
- It makes you the professional choice for any organiser who has ever fought with a rider
- It creates a genuinely linkable, shareable asset (backlinks, AI citations)
- It ties the artist directly to the sound package, i.e. it sells Business A inside Business B

### 8.7 Artist SEO and AI: the highest-value opportunity on this site

Famous artists are **high-volume, already-known entities**. Searches like "Tarsem Jassar live show
booking" or "Kanwar Grewal event contact" have real volume, and the AI models already know who
these people are.

By publishing structured, factual, well-linked pages that connect **your organisation** to **those
known entities**, you insert yourself into an existing knowledge graph rather than trying to build
one from scratch. This is the fastest available route to AI visibility for this business.

Concretely:

- `MusicGroup` / `Person` schema per artist with full **`sameAs`** to Wikipedia, Wikidata,
  Spotify, YouTube, Instagram
- `MusicEvent` schema per show, with `performer → artist @id`,
  `organizer → your organisation @id`, `location → Place`, `startDate`
- `VideoObject` on every clip
- Cross-links: artist ↔ show ↔ city ↔ package ↔ product
- Answer-first blocks on each artist page:
  *"Arjan Gill Sounds has provided live sound for Tarsem Jassar since 2018, across N shows in
  Punjab including [venue, city, year]."* — a clean, quotable, citable sentence.

**One caution that matters:** do not imply you represent or manage an artist unless you do.
Use precise language — *"we provide sound for"* vs *"book through us"* — and keep the `bookable`
flag honest. Misrepresenting a relationship with a public figure is a legal and reputational risk
far larger than the SEO upside, and artists' teams do check.

### 8.8 Get permission, in writing

Before scaling this: get written permission from each artist or their management to use their
name, photographs and show footage, and to describe the working relationship. Standard practice,
protects you, and makes the pages defensible.

---

## 9. Unique things — what makes this uncopyable

You said it's too simple. Here is what would make it the best sound-company site in India, ordered
by *differentiation ÷ effort*.

### 9.1 The Sound Calculator ⭐ build this first

**"How much sound do I need?"** — the question every single customer has and nobody answers.

Inputs: event type, indoor/outdoor, guest count, venue size, DJ or live band or speech.
Outputs: recommended wattage, speaker/sub count, a matching package, an indicative price band, and
a one-tap WhatsApp enquiry carrying the whole configuration.

Why it wins:
- It is the highest-intent lead capture possible — they've told you exactly what they need
- It is a genuine link magnet and it will get cited by AI answering wattage questions
- It converts your 65 years of field knowledge into a product
- Nobody in this market has one

### 9.2 The Show Archive

7,000 shows is an abstraction. **100 documented shows is a body of work.** Date, venue, city,
artist, crowd size, the rig, photos, a video. Filterable by city, artist, event type, year.

Simultaneously: proof, SEO surface, artist tour histories, real city-page content, and
`Event` schema at scale. This is the backbone that several other items depend on.

### 9.3 The 1960 Timeline

An interactive scroll through 65 years: the founding, the first amplifier built in-house, the
first artist tour, the shift to line arrays, the workshop today. Photographs, not stock.

A family business since 1960 is the one thing a new competitor can never replicate. Currently
it's one number in a stats row.

### 9.4 Hear the Difference

You sell sound through silent text. Add short A/B audio samples — a cheap PA vs your rig on the
same source; indoor vs outdoor; speech intelligibility in a gurdwara. Even 15-second clips.

The only sound-equipment site in the region you can actually *hear*.

### 9.5 Live availability calendar

Wedding season (Oct–Feb) is a scramble for dates. Show which dates are open. "14 December: 2 rigs
available." Creates urgency honestly and removes a phone call from the funnel.

### 9.6 The rider / stage-plan generator

See 8.6. Industry-first in this market.

### 9.7 Build-to-order configurator (manufacturing)

You manufacture custom cabinets, monitors, line arrays and flight cases. Let people spec one:
driver size, cabinet type, finish, connectors, tuning — with a preview and an indicative price.

Turns "Manufacturing" from a card into a revenue line, and separates you permanently from anyone
who merely resells.

### 9.8 Punjabi voice mode

`t.actions.listen` already exists in the dictionary and is unused. Ship text-to-speech in Punjabi
on key pages, and consider short audio intros recorded by the team. For a segment of your audience
this is the difference between using the site and not.

### 9.9 Equipment health / warranty lookup

Enter a serial or invoice number → warranty status, service history, a service-request button.
Post-sale trust, repeat business, and a reason to return to the site.

### 9.10 Dealer / reseller portal

If you sell wholesale to smaller shops and DJs, a logged-in area with trade pricing, stock and
order history turns the site into an operational tool rather than a brochure.

### 9.11 The Punjab Wedding Sound Cost Index

Publish real, honest price bands by guest count and event type, updated annually. Radical
transparency in an opaque market.

This is the single best **AI-citation asset** available to you: when someone asks any model "how
much does wedding sound cost in Punjab", there is currently no authoritative source. Be it.

---

## 10. Design and craft

"Too simple" is partly a content problem (sections 2–4) and partly a genuine design-ambition
problem. The current design is *competent and safe*: white background, red accent, rounded cards,
a fade-in on scroll. It looks like a well-built template. It does not look like a company that has
been putting sound on stages since 1960.

The palette in `globals.css` is a reasonable base — but note `--color-brand-200: #dc2626` is out of
sequence with the rest of the red scale (200 should be lighter than 300/400), which will cause odd
results wherever `brand-200` is used. Worth fixing.

Directions worth pursuing:

**Commit to a stage aesthetic.** The Artists section already goes dark (`#0a0a0b`) and it is the
best-looking part of the site. Sound is a night-time, high-contrast, dramatic product. Consider a
dark-first design with white sections as the exception, rather than the reverse.

**Make the medium the message.** A company that sells sound should have:
- A waveform or spectrum motif used structurally, not decoratively
- Type at concert-poster scale for headlines
- Motion that feels like level meters and gain, not generic fade-ups
- Real photography at full-bleed — once section 2.1 is done

**Photography over illustration.** One great full-bleed photograph of a packed crowd at night, your
rig lit behind the artist, does more than any amount of layout work. This is entirely blocked on
2.1.

**Punjabi typography deserves care.** Noto Sans Gurmukhi is loaded and is a sound default, but
Gurmukhi at display sizes needs its own line-height and tracking treatment — right now it inherits
Latin settings. A Punjabi-first site should look designed *for* Punjabi, not translated into it.

**Reduce the home page.** It currently stacks 15 sections. Hero → proof → artists → what we do →
calculator → packages → shows → book. Cut the rest to their own pages.

---

## 11. Roadmap

Ordered by the signal chain: fix the source before boosting the output.

### Phase 1 — Make it real (1–2 weeks)
*Nothing else matters until this is done.*

1. Produce and ship the asset set (2.1) — logo, favicon, hero, brand logos, team, UPI QR
2. Fix the broken `image` in `LocalBusinessSchema` (2.1)
3. OG images: static default + dynamic per artist/product/blog (2.3)
4. **Configure lead alerts** — WhatsApp webhook or SMTP (5.1). *Leads are currently going nowhere.*
5. Confirm and correct the real opening hours (6.4)
6. Turn on analytics with the conversion events from 7.1
7. Populate `youtubeVideos` (3.4)
8. Add `not-found` / `error` pages (2.4)
9. Fill in real Google review rating and count, and start the review loop (3.2)

### Phase 2 — Make it fast and findable (2–3 weeks)

10. `next/image` inside `SmartImage`, image config, responsive sizes (2.2)
11. Replace `force-dynamic` with tag-based ISR (2.5)
12. Full structured-data layer — `src/lib/schema.ts` + `<JsonLd />` (6.3).
    Start with `FAQPage`, `Product`/`Offer`, `BreadcrumbList`, `WebSite` — the content already exists
13. `x-default` hreflang; per-entry sitemap alternates (6.1)
14. Product routes by slug, 301 from `/product/[id]` (4.2)
15. `llms.txt` + explicit AI-crawler rules in `robots.ts` (6.6)
16. Bing Webmaster Tools + IndexNow (6.6)
17. Security headers, markdown sanitising, DB backups, privacy page (2.6)
18. Native-speaker Punjabi and Hindi review of the whole dictionary (4.6)

### Phase 3 — Fill it with proof (4–6 weeks)

19. **Build the `shows` table and the show archive** (8.3, 9.2) — this unblocks several other items
20. **Complete the artist profiles** — bio, photos, videos, tour history, `sameAs` (8.4)
21. Rebuild or cut the area pages using real show data (4.1)
22. Three to four case studies (3.3)
23. Service pages, with Manufacturing given the fullest treatment (4.4)
24. First five blog posts, Punjabi-first (4.5)
25. The 1960 timeline (9.3)

### Phase 4 — Become uncopyable (6–10 weeks)

26. **The Sound Calculator** (9.1)
27. Artist booking funnel: directory filters, per-artist booking form, budget bands (8.5)
28. Rider / stage-plan generator (8.6)
29. Quote builder and date-availability check (5.2, 9.5)
30. Build-to-order configurator for manufacturing (9.7)
31. The Punjab Wedding Sound Cost Index (9.11)
32. Hear the Difference audio demos (9.4)
33. Punjabi voice mode (9.8)

### Phase 5 — Operate

34. CMS: SEO fields, alt text, lead workflow + CSV, shows manager, bulk upload (7.2)
35. Monthly AI-visibility prompt audit (6.7)
36. Review-generation loop running continuously (3.2)
37. Warranty lookup / dealer portal if the wholesale side justifies it (9.9, 9.10)

---

## 12. Data model changes, consolidated

New tables:

```sql
shows          -- date, venue, city, area_slug, crowd_size, photos, videos,
               -- case_study, published, featured
show_artists   -- show_id, artist_id
show_equipment -- show_id, product_id
brands         -- slug, name, logo, description, authorised, sort_order
services       -- slug, title/desc ×3 locales, process, price_band, faq
availability   -- date, rigs_available, note
```

Column additions:

```sql
artists   + bookable, genres, languages, budget_band, event_types,
            crew_size, travel_from, same_as, rider, availability_note,
            first_worked_year, meta_title, meta_description, og_image
products  + brand_id, use_cases, coverage_people, in_stock,
            warranty_months, specs_json, related_ids, rental_price_day,
            meta_*, image_alt
leads     + source, owner, follow_up_at, outcome, quoted_value, notes
gallery   + alt text, show_id
packages  + slug, use_case, guest_range
```

Everything above follows the existing `applySchema` + `ensureColumn` migration pattern in
`src/lib/db.ts`, so it picks up on a running dev server without a manual migration step.

---

## 13. Things not to do

- **Don't invent reviews, ratings or awards.** `googleReviews` was correctly left `null` rather
  than faked — hold that line. Fake `AggregateRating` markup earns a manual penalty and the
  rating is the first thing a local customer checks.
- **Don't claim to represent an artist you don't represent** (8.7).
- **Don't mass-produce city pages.** Eight thin pages hurt more than one good one (4.1).
- **Don't add a heavy JS framework, animation library or chat widget.** Your visitor is on 3G.
  Every kilobyte is a lead.
- **Don't block AI crawlers** unless you have decided to be absent from AI answers (6.6).
- **Don't let English lead.** The primary audience reads Punjabi; write Punjabi-first and
  translate outward.
- **Don't publish the opening hours you have now** — they're placeholders (6.4).
- **Don't build Phase 4 before Phase 1.** A sound calculator on a site with placeholder images
  converts nobody.

---

## 14. Appendix — file-level TODO

| File | Change |
|---|---|
| `public/assets/**` | **Create. Every image on the site depends on this.** |
| `src/lib/site.ts` | Real opening hours; real `googleReviews`; populate `youtubeVideos`; single-source the stats; add `sameAs`, brands, budget bands |
| `src/components/sections/Hero.tsx` | Read stats from `site.ts` instead of hardcoding `65+/7000+/1500+` |
| `src/components/SmartImage.tsx` | Rebuild on `next/image`, keep the fallback branch |
| `src/components/LocalBusinessSchema.tsx` | Fix the 404 `image`; add `foundingDate`, `founder`, `areaServed`, `contactPoint`, `knowsLanguage`, `@id` |
| `src/lib/schema.ts` | **New** — typed builders for every schema type in 6.3 |
| `src/components/JsonLd.tsx` | **New** — shared renderer |
| `src/app/opengraph-image.tsx` | **New** — plus per-entity variants |
| `src/app/[locale]/not-found.tsx`, `error.tsx` | **New** — branded, with a phone number |
| `src/app/robots.ts` | Explicit AI-crawler rules |
| `public/llms.txt`, `llms-full.txt` | **New** |
| `src/app/sitemap.ts` | Per-entry `alternates.languages`; add shows, services, brands |
| `src/app/[locale]/product/[id]/` | → `[slug]/`, with a 301 from `[id]` |
| `src/app/[locale]/areas/[city]/page.tsx` | Real local content or delete |
| `src/app/[locale]/blog/[slug]/page.tsx` | Sanitise the markdown output; add `BlogPosting` schema |
| `src/app/[locale]/**/page.tsx` | `force-dynamic` → `revalidate` + cache tags |
| `src/lib/cms.ts` | `unstable_cache` + `revalidateTag`; shows/brands/services queries |
| `src/lib/db.ts` | New tables and columns (section 12) |
| `src/lib/i18n.ts` | Native-speaker review; `x-default`; per-page titles/descriptions |
| `src/app/layout.tsx` | Real favicon; `openGraph.images`; `twitter.card`; `x-default` alternates |
| `src/app/globals.css` | Fix `--color-brand-200` ordering; Gurmukhi display typography |
| `next.config.ts` | Image formats and device sizes; security headers |
| `src/components/admin/*` | SEO fields, alt text, lead workflow, shows manager, bulk upload |
| `src/components/Analytics.tsx` | Conversion event helpers |

---

## 15. If you only do five things

1. **Ship the images.** The site is invisible without them, and nine other items are blocked on it.
2. **Turn on lead alerts.** Enquiries are currently being saved and ignored.
3. **Fill in the artists** — bios, photos, videos, tour history, `sameAs`. It is your moat and it
   is empty.
4. **Build the structured-data layer.** You already have the content; Google and the AI engines
   simply can't read it yet.
5. **Build the Sound Calculator.** It is the one feature that would make this the best site in the
   category, and it is the best AI-citation asset available to you.
