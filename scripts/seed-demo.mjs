/*
 * Demo content for development: shows, packages, blog posts and enquiries.
 *
 *   npm run seed:demo            add demo content
 *   npm run seed:demo -- --remove   delete everything this script added
 *
 * It goes through the admin API (not the database directly), so it works with
 * any database backend and exercises the same validation as the admin. The
 * dev server must be running. Created ids are kept in data/demo-seed.json so
 * --remove only deletes demo items, never your own content.
 *
 * Env: BASE_URL (default http://localhost:3000), ADMIN_USERNAME, ADMIN_PASSWORD.
 */
import fs from "node:fs";
import path from "node:path";

if (fs.existsSync(".env")) process.loadEnvFile(".env");

const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const USER = process.env.ADMIN_USERNAME || "admin";
const PASS = process.env.ADMIN_PASSWORD || "arjangill";
const LEDGER = path.join(process.cwd(), "data", "demo-seed.json");

let cookie = "";

async function api(method, route, body, headers = {}) {
  const response = await fetch(`${BASE}${route}`, {
    method,
    headers: { "Content-Type": "application/json", Cookie: cookie, ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${method} ${route} -> ${response.status} ${data.error ?? ""}`);
  return data;
}

async function login() {
  const response = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: USER, password: PASS }),
  }).catch(() => null);
  if (!response) throw new Error(`Cannot reach ${BASE}. Start the dev server first (npm run dev).`);
  if (!response.ok) throw new Error(`Sign-in failed (${response.status}). Check ADMIN_USERNAME / ADMIN_PASSWORD.`);
  cookie = (response.headers.get("set-cookie") || "").split(";")[0];
}

function readLedger() {
  try {
    return JSON.parse(fs.readFileSync(LEDGER, "utf8"));
  } catch {
    return {};
  }
}

/* ----------------------------------------------------------------- content */

const shows = [
  {
    title: "Wedding reception at Royal Palace",
    titlePa: "ਰਾਇਲ ਪੈਲੇਸ ਵਿੱਚ ਵਿਆਹ ਦੀ ਰਿਸੈਪਸ਼ਨ",
    titleHi: "रॉयल पैलेस में शादी का रिसेप्शन",
    date: "2025-11-22",
    venue: "Royal Palace Resort",
    city: "Ludhiana",
    areaSlug: "ludhiana",
    crowdSize: 850,
    caption:
      "Full DJ and live sound for a two-day wedding: dual line arrays for the dance floor, a separate speech system for the stage and wireless mics for the family.",
    featured: true,
  },
  {
    title: "Mata di Jagrata, Sirhind",
    titlePa: "ਮਾਤਾ ਦਾ ਜਾਗਰਾਤਾ, ਸਰਹਿੰਦ",
    titleHi: "माता का जागरण, सरहिंद",
    date: "2025-10-11",
    venue: "Community ground",
    city: "Sirhind",
    areaSlug: "sirhind",
    crowdSize: 2500,
    caption:
      "All-night jagrata with clear vocals for the bhajan mandali, delay speakers for the back of the ground and a standby amplifier so the sound never dropped.",
  },
  {
    title: "Gurpurab kirtan darbar",
    titlePa: "ਗੁਰਪੁਰਬ ਕੀਰਤਨ ਦਰਬਾਰ",
    titleHi: "गुरपुरब कीर्तन दरबार",
    date: "2025-11-05",
    venue: "Gurdwara Sahib",
    city: "Fatehgarh Sahib",
    areaSlug: "fatehgarh-sahib",
    crowdSize: 3000,
    caption:
      "Warm, natural sound for kirtan and katha across the darbar hall and the langar area, with ceiling speakers so the sangat hears every word.",
    featured: true,
  },
  {
    title: "College annual fest",
    titlePa: "ਕਾਲਜ ਦਾ ਸਾਲਾਨਾ ਮੇਲਾ",
    titleHi: "कॉलेज का वार्षिक उत्सव",
    date: "2026-02-14",
    venue: "Main campus ground",
    city: "Patiala",
    areaSlug: "patiala",
    crowdSize: 4000,
    caption:
      "Stage sound, monitors and lights for a full day of bhangra, giddha and a live artist night.",
  },
  {
    title: "Village mela stage",
    titlePa: "ਪਿੰਡ ਦੇ ਮੇਲੇ ਦੀ ਸਟੇਜ",
    titleHi: "गांव के मेले का मंच",
    date: "2026-03-08",
    venue: "Village sports ground",
    city: "Khamanon",
    areaSlug: "khamanon",
    crowdSize: 1500,
    caption:
      "Open-air stage for the annual mela: loud and clear for kabaddi commentary by day and the music programme at night.",
  },
  {
    title: "Engagement ceremony and DJ night",
    titlePa: "ਮੰਗਣੀ ਅਤੇ ਡੀਜੇ ਨਾਈਟ",
    titleHi: "सगाई और डीजे नाइट",
    date: "2026-01-18",
    venue: "Green Farms",
    city: "Morinda",
    areaSlug: "morinda",
    crowdSize: 400,
    caption: "Compact DJ setup with moving-head lights and a dance floor sub rig for an indoor engagement party.",
  },
];

const packages = [
  {
    title: "Jagrata Package",
    titlePa: "ਜਾਗਰਾਤਾ ਪੈਕੇਜ",
    titleHi: "जागरण पैकेज",
    description: "Clear, all-night sound for jagratas and religious programmes, with an operator on site.",
    includes: [
      "4 top speakers with stands",
      "2 subwoofers",
      "12 channel mixer",
      "6 microphones for the mandali",
      "Standby amplifier and operator",
    ],
    price: "",
    priceMin: null,
  },
  {
    title: "Concert Stage Package",
    titlePa: "ਕੰਸਰਟ ਸਟੇਜ ਪੈਕੇਜ",
    titleHi: "कॉन्सर्ट स्टेज पैकेज",
    description: "Line arrays, stage monitors and a sound engineer for artist nights and big open-air events.",
    includes: [
      "Line array system",
      "4 double-18 subwoofers",
      "Stage monitors for the artist",
      "Digital mixing console",
      "Sound engineer and crew",
    ],
    price: "",
    priceMin: null,
  },
];

const posts = [
  {
    title: "How much sound do I need for a wedding of 500 guests?",
    excerpt:
      "For an outdoor wedding of about 500 guests you typically need two top speakers per side, two subwoofers and a mixer with wireless mics. Here is how to judge it.",
    content: `For an outdoor wedding of about **500 guests**, a typical setup is **four top speakers, two subwoofers and a mixer with two wireless microphones**. Indoors, you can usually do the same job with half the speakers.

## What changes the answer

- **Indoor or outdoor.** Open grounds swallow sound, so you need more power outdoors.
- **DJ or speeches.** A dance floor needs subwoofers; speeches and kirtan need clarity more than bass.
- **Shape of the venue.** Long pandals need delay speakers at the back so everyone hears clearly.

## Try the calculator

Use our [sound calculator](/en/sound-calculator) for a quick suggestion, then call us and we will confirm the setup after looking at your venue.`,
    published: true,
  },
  {
    title: "Kirtan sound: why clarity matters more than volume",
    excerpt:
      "Good kirtan sound is about every word being clear across the darbar, not about being loud. A few simple choices make the biggest difference.",
    content: `The goal of kirtan sound is simple: **every word of gurbani should be clear to every person in the darbar**, from the front to the langar hall.

## What we do differently for kirtan

1. **Smaller speakers, more of them.** Several ceiling or column speakers sound clearer than two big ones at full volume.
2. **Gentle equalisation.** We keep harmonium and tabla natural and avoid harsh treble.
3. **Separate zones.** The darbar, the verandah and the langar hall each get their own level.

Call us before your next gurpurab and we will visit the gurdwara to plan it with the committee.`,
    published: true,
  },
  {
    title: "Checklist before you book a DJ for your function",
    excerpt: "Seven questions to ask any sound company before you pay an advance.",
    content: `Before paying an advance, ask these questions:

- Is the equipment **genuine and branded**, and will you see it before the day?
- Is a **standby amplifier** included in case something fails?
- Who **operates** the system during the function?
- What time will the team arrive for **setup and sound check**?
- Is **transport and installation** included in the price?
- What happens if the function **runs late**?
- Can you speak to a **past customer**?

We are happy to answer all of these on the phone.`,
    published: false,
  },
];

const leads = [
  { name: "Gurpreet Kaur", phone: "9000000101", need: "Wedding sound", eventDate: "2026-11-20", location: "Khanna", callTime: "Evening", note: "About 600 guests, outdoor.", locale: "pa", status: "new" },
  { name: "Harjit Singh", phone: "9000000102", need: "Jagrata", eventDate: "2026-10-18", location: "Sirhind", callTime: "Morning", note: "", locale: "pa", status: "new" },
  { name: "Rohit Sharma", phone: "9000000103", need: "DJ for engagement", eventDate: "2026-12-05", location: "Morinda", callTime: "", note: "Indoor hall, needs lights too.", locale: "hi", status: "new" },
  { name: "Simran Gill", phone: "9000000104", need: "Buy an amplifier", eventDate: "", location: "Ludhiana", callTime: "Afternoon", note: "Looking at the RMX series.", locale: "en", status: "called" },
  { name: "Balwinder Singh", phone: "9000000105", need: "Gurdwara installation", eventDate: "", location: "Fatehgarh Sahib", callTime: "", note: "Ceiling speakers for the darbar hall.", locale: "pa", status: "called" },
  { name: "Neha Verma", phone: "9000000106", need: "School annual day", eventDate: "2026-02-10", location: "Patiala", callTime: "Morning", note: "", locale: "hi", status: "done" },
  { name: "Amandeep Sandhu", phone: "9000000107", need: "Repair", eventDate: "", location: "Khamanon", callTime: "", note: "Mixer channel not working.", locale: "pa", status: "done" },
];

/* -------------------------------------------------------------------- run */

async function seed() {
  const ledger = readLedger();
  if (Object.keys(ledger).length > 0) {
    console.log("Demo content is already present. Run with --remove first to start over.");
    return;
  }

  const created = { shows: [], packages: [], posts: [], leads: [] };
  const { products } = await api("GET", "/api/products");
  const productIds = products.slice(0, 4).map((product) => product.id);

  for (const [index, show] of shows.entries()) {
    const { show: row } = await api("POST", "/api/shows", {
      titlePa: "",
      titleHi: "",
      captionPa: "",
      captionHi: "",
      photos: [],
      videos: [],
      artistIds: [],
      productIds: productIds.slice(0, 2 + (index % 3)),
      equipment: "",
      featured: false,
      published: true,
      sortOrder: 100 + index,
      ...show,
    });
    created.shows.push(row.id);
  }
  console.log(`  ${created.shows.length} shows`);

  for (const [index, pkg] of packages.entries()) {
    const { package: row } = await api("POST", "/api/packages", {
      descriptionPa: "",
      descriptionHi: "",
      includesPa: [],
      includesHi: [],
      image: "",
      sortOrder: 100 + index,
      ...pkg,
    });
    created.packages.push(row.id);
  }
  console.log(`  ${created.packages.length} packages`);

  for (const post of posts) {
    const { post: row } = await api("POST", "/api/posts", {
      titlePa: "",
      titleHi: "",
      slug: "",
      excerptPa: "",
      excerptHi: "",
      contentPa: "",
      contentHi: "",
      coverImage: "",
      ...post,
    });
    created.posts.push(row.id);
  }
  console.log(`  ${created.posts.length} blog posts (English only, so you can try AI translation)`);

  for (const [index, { status, ...lead }] of leads.entries()) {
    // The public form is rate limited per IP; give each demo lead its own.
    const { lead: row } = await api("POST", "/api/leads", { ...lead, website: "" }, {
      "X-Forwarded-For": `10.0.0.${index + 1}`,
    });
    if (status !== "new") await api("PATCH", `/api/leads/${row.id}`, { status });
    created.leads.push(row.id);
  }
  console.log(`  ${created.leads.length} enquiries`);

  fs.mkdirSync(path.dirname(LEDGER), { recursive: true });
  fs.writeFileSync(LEDGER, JSON.stringify(created, null, 2));
  console.log(`Done. Remove it again with: npm run seed:demo -- --remove`);
}

async function remove() {
  const ledger = readLedger();
  const routes = { shows: "shows", packages: "packages", posts: "posts", leads: "leads" };
  let count = 0;
  for (const [kind, ids] of Object.entries(ledger)) {
    for (const id of ids) {
      try {
        await api("DELETE", `/api/${routes[kind]}/${id}`);
        count += 1;
      } catch (error) {
        console.warn(`  skipped ${kind} ${id}: ${error.message}`);
      }
    }
  }
  fs.rmSync(LEDGER, { force: true });
  console.log(`Removed ${count} demo items.`);
}

try {
  await login();
  console.log(`Using ${BASE}`);
  if (process.argv.includes("--remove")) await remove();
  else await seed();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
