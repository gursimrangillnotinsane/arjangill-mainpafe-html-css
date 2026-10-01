import "server-only";

import { z } from "zod";
import { generateStructured } from "@/lib/ai";
import { fetchPublicPage, pageToText } from "@/lib/fetch-page";

const schema = z.object({
  found: z.boolean(),
  name: z.string(),
  brand: z.string(),
  model: z.string(),
  power: z.string(),
  category: z.enum(["amplifier", "mixer", "manufactured", "other"]),
  summary: z.string(),
  specifications: z.array(z.object({ label: z.string(), value: z.string() })),
});

export type ExtractedProduct = z.infer<typeof schema> & { sourceUrl: string };

const INSTRUCTIONS = `You read a product web page for professional audio equipment (amplifiers, mixers, speakers, microphones, DJ gear) and extract its technical specifications for a shop's product catalogue.

Rules:
- Use only facts stated on the page. Never guess or invent values. If a value is not on the page, leave it out.
- "specifications": the technical specifications as label/value pairs, in English, in the page's order. Keep numbers and units exactly as written (W, Ω, Hz, kHz, dB, V, kg, mm). Combine a label's multiple values into one value separated by " / ". Skip prices, shipping, warranty marketing, reviews and unrelated products. At most 40 rows.
- "power": the main output power rating in short form, e.g. "2 x 1000W @ 4Ω", or "" if not stated.
- "summary": one or two plain, factual English sentences describing what the product is and who it suits, based on the page. No hype words.
- "category": "amplifier" for power amplifiers, "mixer" for mixing consoles, "other" for anything else. Never choose "manufactured".
- "found": false if the page is not a single product page or has no specifications; then return empty values.`;

/**
 * Reads specifications from a product page link, or from text the admin
 * copied off a page (for sites that block automated requests).
 */
export async function extractProduct(source: { url?: string; text?: string }): Promise<ExtractedProduct> {
  let input: string;
  let sourceUrl = "";
  if (source.url) {
    const page = await fetchPublicPage(source.url);
    sourceUrl = page.url;
    input = `Page URL: ${page.url}\n\n${pageToText(page.html)}`;
  } else {
    input = `Text copied from a product page:\n\n${(source.text ?? "").slice(0, 60_000)}`;
  }
  const result = await generateStructured({
    schema,
    name: "product_specifications",
    instructions: INSTRUCTIONS,
    input,
  });
  return {
    ...result,
    specifications: result.specifications
      .map((row) => ({ label: row.label.trim(), value: row.value.trim() }))
      .filter((row) => row.label && row.value)
      .slice(0, 40),
    sourceUrl,
  };
}
