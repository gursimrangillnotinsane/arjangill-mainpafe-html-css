import { NextResponse } from "next/server";
import { badRequest, guard, serverError } from "@/lib/api";
import { TranslationError, translationEnabled } from "@/lib/translate";
import { backfillItem, isBackfillKind, pendingTranslations } from "@/lib/translate-backfill";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Lists content that is missing Punjabi or Hindi text. */
export async function GET() {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;
  return NextResponse.json({ pending: await pendingTranslations() });
}

/** Translates one item: { kind: "products", id: 12 }. */
export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  if (!translationEnabled()) {
    return NextResponse.json({ error: "AI translation is off." }, { status: 503 });
  }

  const body = (await request.json().catch(() => null)) as { kind?: unknown; id?: unknown } | null;
  if (!isBackfillKind(body?.kind) || typeof body.id !== "number") {
    return badRequest("Send { kind, id }");
  }

  try {
    return NextResponse.json(await backfillItem(body.kind, body.id));
  } catch (error) {
    if (error instanceof TranslationError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return serverError(error);
  }
}
