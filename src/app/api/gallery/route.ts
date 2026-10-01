import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, serverError } from "@/lib/api";
import { TAGS, createGalleryItem, listGalleryItems, galleryCategoryExists } from "@/lib/cms";
import { parseGalleryInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ items: await listGalleryItems() });
}

export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  try {
    const input = parseGalleryInput(await request.json());
    if (!input) return badRequest("An image is required");
    if (!(await galleryCategoryExists(input.category))) return badRequest("Unknown gallery category");
    const item = await createGalleryItem(input);
    revalidateTag(TAGS.gallery, { expire: 0 });
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
