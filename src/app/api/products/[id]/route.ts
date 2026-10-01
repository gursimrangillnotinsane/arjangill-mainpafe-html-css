import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, notFound, parseId, serverError } from "@/lib/api";
import { TAGS, deleteProduct, getProduct, updateProduct } from "@/lib/cms";
import { parseProductInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const numeric = parseId(id);
  const product = numeric === null ? null : await getProduct(numeric);
  if (!product) return notFound("Product not found");
  return NextResponse.json({ product });
}

export async function PUT(request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid product id");

  try {
    const input = parseProductInput(await request.json());
    if (!input) return badRequest("A product name is required");
    const product = await updateProduct(numeric, input);
    if (!product) return notFound("Product not found");
    revalidateTag(TAGS.products, { expire: 0 });
    return NextResponse.json({ product });
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid product id");

  await deleteProduct(numeric);
  revalidateTag(TAGS.products, { expire: 0 });
  return NextResponse.json({ ok: true });
}
