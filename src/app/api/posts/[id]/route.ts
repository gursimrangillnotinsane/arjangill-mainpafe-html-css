import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, notFound, parseId, serverError } from "@/lib/api";
import { TAGS, deletePost, getPost, updatePost } from "@/lib/cms";
import { parsePostInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const numeric = parseId(id);
  const post = numeric === null ? null : await getPost(numeric);
  if (!post) return notFound("Post not found");
  return NextResponse.json({ post });
}

export async function PUT(request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid post id");

  try {
    const input = parsePostInput(await request.json());
    if (!input) return badRequest("A title is required");
    const post = await updatePost(numeric, input);
    if (!post) return notFound("Post not found");
    revalidateTag(TAGS.posts, { expire: 0 });
    return NextResponse.json({ post });
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid post id");

  await deletePost(numeric);
  revalidateTag(TAGS.posts, { expire: 0 });
  return NextResponse.json({ ok: true });
}
