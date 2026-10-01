import { NextResponse } from "next/server";
import { badRequest, guard, notFound, parseId } from "@/lib/api";
import { deleteLead, listLeads, updateLeadStatus } from "@/lib/cms";
import { parseLeadStatus } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid lead id");

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const status = parseLeadStatus(body.status);
  if (!status) return badRequest("Invalid status");

  const lead = await updateLeadStatus(numeric, status);
  if (!lead) return notFound("Lead not found");
  return NextResponse.json({ lead });
}

export async function DELETE(_request: Request, { params }: Context) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numeric = parseId(id);
  if (numeric === null) return badRequest("Invalid lead id");

  await deleteLead(numeric);
  return NextResponse.json({ ok: true });
}

export async function GET() {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;
  return NextResponse.json({ leads: await listLeads() });
}
