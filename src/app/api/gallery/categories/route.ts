import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, serverError } from "@/lib/api";
import { TAGS, createGalleryCategory, listGalleryCategories } from "@/lib/cms";
import { parseGalleryCategoryInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ categories: await listGalleryCategories() });
}

export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  try {
    const input = parseGalleryCategoryInput(await request.json());
    if (!input) return badRequest("A category name is required");
    const category = await createGalleryCategory(input);
    revalidateTag(TAGS.gallery, { expire: 0 });
    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
