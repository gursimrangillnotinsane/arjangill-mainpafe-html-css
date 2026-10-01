import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, serverError } from "@/lib/api";
import { TAGS, createShow, listShows } from "@/lib/cms";
import { parseShowInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const unauthorized = await guard();
  return NextResponse.json({
    shows: await listShows({ publishedOnly: unauthorized !== null }),
  });
}

export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  try {
    const input = parseShowInput(await request.json());
    if (!input) return badRequest("A show title is required");
    const show = await createShow(input);
    revalidateTag(TAGS.shows, { expire: 0 });
    return NextResponse.json({ show }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
