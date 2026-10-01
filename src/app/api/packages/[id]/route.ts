import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, notFound, parseId, serverError } from "@/lib/api";
import { TAGS, deletePackage, getPackage, updatePackage } from "@/lib/cms";
import { parsePackageInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const numeric = parseId(id);
  const pkg = numeric === null ? null : await getPackage(numeric);
  if (!pkg) return notFound("Package not found");
  return NextResponse.json({ package: pkg });
}

export async function PUT(request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid package id");

  try {
    const input = parsePackageInput(await request.json());
    if (!input) return badRequest("A package title is required");
    const pkg = await updatePackage(numeric, input);
    if (!pkg) return notFound("Package not found");
    revalidateTag(TAGS.packages, { expire: 0 });
    return NextResponse.json({ package: pkg });
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid package id");

  await deletePackage(numeric);
  revalidateTag(TAGS.packages, { expire: 0 });
  return NextResponse.json({ ok: true });
}
