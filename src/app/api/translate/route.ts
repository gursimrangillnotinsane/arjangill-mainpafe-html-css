import { NextResponse } from "next/server";
import { badRequest, guard, serverError } from "@/lib/api";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import {
  MAX_CHARS,
  MAX_FIELDS,
  TranslationError,
  translateFields,
  translationEnabled,
} from "@/lib/translate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET() {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;
  return NextResponse.json({ enabled: translationEnabled() });
}

export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  if (!translationEnabled()) {
    return NextResponse.json(
      { error: "AI translation is off. Set OPENAI_API_KEY (or ANTHROPIC_API_KEY) in .env to turn it on." },
      { status: 503 },
    );
  }

  const limit = rateLimit(`translate:${clientKey(request)}`, 30, 60_000);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Too many translations. Wait a minute." }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as { fields?: unknown } | null;
  const raw = body?.fields;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return badRequest("Send { fields: { key: englishText } }");
  }

  const fields: Record<string, string> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (!/^[A-Za-z0-9_]{1,40}$/.test(key)) return badRequest(`Invalid field name: ${key}`);
    if (typeof value !== "string") return badRequest(`Field ${key} must be text`);
    fields[key] = value;
  }

  const count = Object.keys(fields).length;
  const chars = Object.values(fields).reduce((sum, value) => sum + value.length, 0);
  if (count === 0) return badRequest("Nothing to translate");
  if (count > MAX_FIELDS) return badRequest(`At most ${MAX_FIELDS} fields at a time`);
  if (chars > MAX_CHARS) return badRequest("The text is too long to translate in one go");

  try {
    return NextResponse.json(await translateFields(fields));
  } catch (error) {
    if (error instanceof TranslationError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return serverError(error);
  }
}
