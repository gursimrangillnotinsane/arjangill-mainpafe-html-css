/*
 * Generates the site's atmosphere images (hero backgrounds) with OpenAI.
 *
 *   npm run images:generate            create missing images
 *   npm run images:generate -- --force regenerate all
 *   npm run images:generate -- shows   only the named image(s)
 *
 * Only mood imagery: stages, light, equipment, crowds without identifiable
 * faces. Never generate photos of real products, the team, customers or
 * specific past events; those must be real photos.
 *
 * Env: OPENAI_API_KEY (or OPENAPI), IMAGE_MODEL (default gpt-image-2).
 */
import fs from "node:fs";
import path from "node:path";
import OpenAI from "openai";

if (fs.existsSync(".env")) process.loadEnvFile(".env");

const apiKey = process.env.OPENAI_API_KEY || process.env.OPENAPI;
if (!apiKey) {
  console.error("Set OPENAI_API_KEY (or OPENAPI) in .env");
  process.exit(1);
}

const MODEL = process.env.IMAGE_MODEL || "gpt-image-2";
const OUT = path.join(process.cwd(), "public", "assets", "img");

const STYLE =
  "Photorealistic, cinematic night photography, shot on a full-frame camera. Deep black shadows with " +
  "saturated crimson-red stage lighting and warm amber accents, haze and light beams. Premium, confident, " +
  "high contrast. Composition leaves calm, darker negative space in the centre and lower half for a " +
  "large white headline. No text, no letters, no logos, no brand names, no watermarks, no recognizable faces.";

const IMAGES = {
  "hero-stage": "A huge outdoor concert stage in Punjab at night seen from the crowd: rows of line-array speakers, moving-head lights cutting red beams through haze, silhouetted audience with raised hands.",
  abouts: "Close-up of a professional live-sound mixing console at a night event, faders and glowing channel meters, a sound engineer's hands slightly blurred, stage lights bokeh behind.",
  "heroes/products": "A dark showroom with stacks of professional power amplifiers and speaker cabinets, red rim light along the metal edges, reflections on a polished floor.",
  "heroes/services": "A sound engineer at the front-of-house desk during a big outdoor event, seen from behind, looking at a glowing stage full of red light and haze.",
  "heroes/shows": "A grand Indian wedding reception venue at night: a decorated stage with marigold and fairy lights, red wash lighting, tall speaker stacks at both sides, guests as soft silhouettes.",
  "heroes/artists": "A singer's silhouette on stage holding a microphone, strong red backlight and beams through haze, crowd hands in the foreground out of focus.",
  "heroes/packages": "Flown line-array speaker hangs and subwoofers at an open-air event before the show, stage lights testing red beams at dusk.",
  "heroes/gallery": "A joyful festival crowd at night from behind, hands in the air, confetti and red and amber light bokeh, big stage glow in the distance.",
  "heroes/blog": "Studio headphones and a vocal microphone on a dark wooden desk, a small mixer with glowing meters, moody red practical light.",
  "heroes/calculator": "Macro shot of a large loudspeaker cone and its surround, lit by a sweeping red light, fine texture detail, dark background.",
  "heroes/areas": "Punjab farmland at dusk with a village mela stage glowing red and amber in the distance, strings of lights, silhouettes of trees, dramatic sky.",
};

const force = process.argv.includes("--force");
const only = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const client = new OpenAI({ apiKey });

async function generate(name, subject) {
  const file = path.join(OUT, `${name}.jpg`);
  if (!force && fs.existsSync(file)) {
    console.log(`  skip ${name} (exists)`);
    return;
  }
  const started = Date.now();
  const result = await client.images.generate({
    model: MODEL,
    prompt: `${subject}\n\n${STYLE}`,
    size: "1536x1024",
    quality: "medium",
    output_format: "jpeg",
    output_compression: 82,
    n: 1,
  });
  const data = result.data?.[0]?.b64_json;
  if (!data) throw new Error(`no image returned for ${name}`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(data, "base64"));
  console.log(`  ${name}.jpg (${Math.round(fs.statSync(file).size / 1024)} KB, ${((Date.now() - started) / 1000).toFixed(0)}s)`);
}

const entries = Object.entries(IMAGES).filter(([name]) => only.length === 0 || only.some((o) => name.endsWith(o)));
console.log(`Generating ${entries.length} image(s) with ${MODEL}...`);

// A few at a time to stay inside rate limits.
const failures = [];
for (let i = 0; i < entries.length; i += 3) {
  await Promise.all(
    entries.slice(i, i + 3).map(([name, subject]) =>
      generate(name, subject).catch((error) => failures.push(`${name}: ${error.message}`)),
    ),
  );
}
if (failures.length > 0) {
  console.error(`Failed:\n  ${failures.join("\n  ")}`);
  process.exitCode = 1;
}
