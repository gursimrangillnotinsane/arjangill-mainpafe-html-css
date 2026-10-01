import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, notFound, parseId, serverError } from "@/lib/api";
import { TAGS, deleteShow, getShow, updateShow } from "@/lib/cms";
import { parseShowInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const numeric = parseId(id);
  const show = numeric === null ? null : await getShow(numeric);
  if (!show) return notFound("Show not found");
  if (!show.published && (await guard())) return notFound("Show not found");
  return NextResponse.json({ show });
}

export async function PUT(request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid show id");

  try {
    const input = parseShowInput(await request.json());
    if (!input) return badRequest("A show title is required");
    const show = await updateShow(numeric, input);
    if (!show) return notFound("Show not found");
    revalidateTag(TAGS.shows, { expire: 0 });
    return NextResponse.json({ show });
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid show id");

  await deleteShow(numeric);
  revalidateTag(TAGS.shows, { expire: 0 });
  return NextResponse.json({ ok: true });
}
