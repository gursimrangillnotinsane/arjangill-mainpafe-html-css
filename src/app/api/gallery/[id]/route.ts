import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, notFound, parseId, serverError } from "@/lib/api";
import { TAGS, deleteGalleryItem, listGalleryItems, updateGalleryItem, galleryCategoryExists } from "@/lib/cms";
import { parseGalleryInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const numeric = parseId(id);
  const item = (await listGalleryItems()).find((entry) => entry.id === numeric);
  if (!item) return notFound("Gallery item not found");
  return NextResponse.json({ item });
}

export async function PUT(request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid gallery item id");

  try {
    const input = parseGalleryInput(await request.json());
    if (!input) return badRequest("An image is required");
    if (!(await galleryCategoryExists(input.category))) return badRequest("Unknown gallery category");
    const item = await updateGalleryItem(numeric, input);
    if (!item) return notFound("Gallery item not found");
    revalidateTag(TAGS.gallery, { expire: 0 });
    return NextResponse.json({ item });
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid gallery item id");

  await deleteGalleryItem(numeric);
  revalidateTag(TAGS.gallery, { expire: 0 });
  return NextResponse.json({ ok: true });
}
