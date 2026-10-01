import { NextResponse } from "next/server";
import sitemap from "@/app/sitemap";
import { guard, serverError } from "@/lib/api";
import { indexNowConfigured, submitToIndexNow } from "@/lib/indexnow";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ configured: indexNowConfigured() });
}

export async function POST() {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  if (!indexNowConfigured()) {
    return NextResponse.json(
      { error: "INDEXNOW_KEY is not set. Add it to the environment first." },
      { status: 400 },
    );
  }

  try {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);
    const result = await submitToIndexNow(urls);
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return serverError(error);
  }
}
