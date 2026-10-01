import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, serverError } from "@/lib/api";
import { TAGS, createArtist, listArtists } from "@/lib/cms";
import { parseArtistInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  // Drafts (unconfirmed artists) are only visible to signed-in admins.
  const unauthorized = await guard();
  return NextResponse.json({
    artists: await listArtists({ publishedOnly: unauthorized !== null }),
  });
}

export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  try {
    const input = parseArtistInput(await request.json());
    if (!input) return badRequest("An artist name is required");
    const artist = await createArtist(input);
    revalidateTag(TAGS.artists, { expire: 0 });
    return NextResponse.json({ artist }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
