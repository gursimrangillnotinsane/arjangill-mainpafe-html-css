import "server-only";

import { z } from "zod";
import { AiError, aiEnabled, generateStructured } from "@/lib/ai";

/*
 * AI translation for the CMS: English source text in, Punjabi (Gurmukhi) and
 * Hindi (Devanagari) out. Provider and model come from src/lib/ai.ts.
 */

export const MAX_FIELDS = 40;
export const MAX_CHARS = 40_000;

const SYSTEM_PROMPT = `You translate website content for Arjan Gill Sounds, a family-run DJ, live sound and audio equipment business in Khamanon, Punjab (India), running since 1960. Readers are wedding families, gurdwara committees, event organisers and village customers across Punjab.

You receive a JSON object of English fields. Return every field translated into:
- "pa": Punjabi in Gurmukhi script
- "hi": Hindi in Devanagari script

How to translate:
- Write the way a local business in Punjab would actually speak to customers: warm, plain and natural. Avoid stiff, literary or government-style vocabulary.
- Where people normally say the English word (DJ, speaker, mixer, amplifier, subwoofer, sound system, booking, package, watt), transliterate it into the target script instead of inventing a formal equivalent.
- Keep brand names, model numbers, product codes, people's names as they are commonly written in that script, numbers, prices (₹), units (W, kW, dB, Hz), phone numbers, URLs and email addresses unchanged.
- Preserve formatting exactly: Markdown syntax, HTML tags and attributes, line breaks and list structure. Translate only the human-readable text inside them.
- If a field is empty, return an empty string for it.
- Return the same keys you were given, nothing more.`;

export function translationEnabled() {
  return aiEnabled();
}

export type Translations = {
  pa: Record<string, string>;
  hi: Record<string, string>;
};

/** Kept for existing imports; translation errors are AI errors. */
export { AiError as TranslationError };

export async function translateFields(fields: Record<string, string>): Promise<Translations> {
  const keys = Object.keys(fields).filter((key) => fields[key].trim() !== "");
  if (keys.length === 0) return { pa: {}, hi: {} };

  const shape = Object.fromEntries(keys.map((key) => [key, z.string()]));
  const schema = z.object({ pa: z.object(shape), hi: z.object(shape) });
  const source = Object.fromEntries(keys.map((key) => [key, fields[key]]));

  return generateStructured<Translations>({
    schema: schema as unknown as z.ZodType<Translations>,
    name: "translations",
    instructions: SYSTEM_PROMPT,
    input: JSON.stringify(source, null, 2),
  });
}
