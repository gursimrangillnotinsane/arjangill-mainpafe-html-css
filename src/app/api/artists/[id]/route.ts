import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, notFound, parseId, serverError } from "@/lib/api";
import { TAGS, deleteArtist, getArtist, updateArtist } from "@/lib/cms";
import { parseArtistInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const numeric = parseId(id);
  const artist = numeric === null ? null : await getArtist(numeric);
  if (!artist) return notFound("Artist not found");
  if (!artist.published && (await guard())) return notFound("Artist not found");
  return NextResponse.json({ artist });
}

export async function PUT(request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid artist id");

  try {
    const input = parseArtistInput(await request.json());
    if (!input) return badRequest("An artist name is required");
    const artist = await updateArtist(numeric, input);
    if (!artist) return notFound("Artist not found");
    revalidateTag(TAGS.artists, { expire: 0 });
    return NextResponse.json({ artist });
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid artist id");

  await deleteArtist(numeric);
  revalidateTag(TAGS.artists, { expire: 0 });
  return NextResponse.json({ ok: true });
}
