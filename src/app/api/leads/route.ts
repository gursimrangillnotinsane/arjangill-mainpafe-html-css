import { NextResponse } from "next/server";
import { badRequest, guard, serverError } from "@/lib/api";
import { createLead, listLeads } from "@/lib/cms";
import { notifyLead } from "@/lib/notify";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { parseLeadInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;
  return NextResponse.json({ leads: await listLeads() });
}

export async function POST(request: Request) {
  const limit = rateLimit(`lead:${clientKey(request)}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please call us instead." },
      { status: 429 },
    );
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot: real users never fill this hidden field.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ ok: true, spam: true });
    }

    const input = parseLeadInput(body);
    if (!input) return badRequest("Please provide a name and a 10 digit phone number.");

    const lead = await createLead(input);
    await notifyLead(lead);

    return NextResponse.json({ lead }, { status: 201 });
  } catch (error) {
    return serverError(error);
  }
}
