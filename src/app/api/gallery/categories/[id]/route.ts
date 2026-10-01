import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, notFound, parseId, serverError } from "@/lib/api";
import { TAGS, deleteGalleryCategory, updateGalleryCategory } from "@/lib/cms";
import { parseGalleryCategoryInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const numeric = parseId((await params).id);
  if (numeric === null) return badRequest("Invalid category id");

  try {
    const input = parseGalleryCategoryInput(await request.json());
    if (!input) return badRequest("A category name is required");
    const category = await updateGalleryCategory(numeric, input);
    if (!category) return notFound("Category not found");
    revalidateTag(TAGS.gallery, { expire: 0 });
    return NextResponse.json({ category });
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const numeric = parseId((await params).id);
  if (numeric === null) return badRequest("Invalid category id");

  const result = await deleteGalleryCategory(numeric);
  if (result.inUse > 0) {
    return NextResponse.json(
      { error: `${result.inUse} photo${result.inUse === 1 ? " uses" : "s use"} this category. Move them to another category first.` },
      { status: 409 },
    );
  }
  if (!result.deleted) return notFound("Category not found");
  revalidateTag(TAGS.gallery, { expire: 0 });
  return NextResponse.json({ ok: true });
}
