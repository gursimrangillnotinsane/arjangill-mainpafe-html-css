import { NextResponse } from "next/server";
import { AiError } from "@/lib/ai";
import { badRequest, guard, serverError } from "@/lib/api";
import { extractProduct } from "@/lib/extract-product";
import { FetchPageError } from "@/lib/fetch-page";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Admin: { url } or { text } -> product details and specifications read from it. */
export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const limit = rateLimit(`extract:${clientKey(request)}`, 20, 60_000);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Too many imports. Wait a minute." }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as { url?: unknown; text?: unknown } | null;
  const url = typeof body?.url === "string" ? body.url.trim() : "";
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!url && text.length < 20) return badRequest("Paste a product page link, or the specifications text.");

  try {
    const product = await extractProduct(url ? { url } : { text });
    if (!product.found || product.specifications.length === 0) {
      return NextResponse.json(
        { error: "No specifications found on that page. Try the product's own page on the maker's website." },
        { status: 422 },
      );
    }
    return NextResponse.json({ product });
  } catch (error) {
    if (error instanceof FetchPageError) return NextResponse.json({ error: error.message }, { status: 422 });
    if (error instanceof AiError) return NextResponse.json({ error: error.message }, { status: error.status });
    return serverError(error);
  }
}
