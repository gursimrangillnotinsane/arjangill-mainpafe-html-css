import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, serverError } from "@/lib/api";
import { TAGS, createProduct, listProducts } from "@/lib/cms";
import { parseProductInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ products: await listProducts() });
}

export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  try {
    const input = parseProductInput(await request.json());
    if (!input) return badRequest("A product name is required");
    const product = await createProduct(input);
    revalidateTag(TAGS.products, { expire: 0 });
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
