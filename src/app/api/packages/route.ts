import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { badRequest, guard, serverError } from "@/lib/api";
import { TAGS, createPackage, listPackages } from "@/lib/cms";
import { parsePackageInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ packages: await listPackages() });
}

export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  try {
    const input = parsePackageInput(await request.json());
    if (!input) return badRequest("A package title is required");
    const pkg = await createPackage(input);
    revalidateTag(TAGS.packages, { expire: 0 });
    return NextResponse.json({ package: pkg }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
