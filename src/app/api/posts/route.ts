import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, serverError } from "@/lib/api";
import { TAGS, createPost, listPosts } from "@/lib/cms";
import { parsePostInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  // Drafts are only visible to signed-in admins.
  const isAdmin = (await guard()) === null;
  const publishedOnly = !isAdmin || new URL(request.url).searchParams.get("published") === "true";
  return NextResponse.json({ posts: await listPosts({ publishedOnly }) });
}

export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  try {
    const input = parsePostInput(await request.json());
    if (!input) return badRequest("A title is required");
    const post = await createPost(input);
    revalidateTag(TAGS.posts, { expire: 0 });
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
