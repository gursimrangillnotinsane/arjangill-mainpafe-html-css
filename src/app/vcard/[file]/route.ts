import { buildVCard, fullName, personBySlug } from "@/lib/vcard";

export const runtime = "nodejs";

/** Serves /vcard/<slug>.vcf so phones offer "Add to contacts". */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const person = file.endsWith(".vcf") ? personBySlug(file.slice(0, -4)) : undefined;
  if (!person) return new Response("Not found", { status: 404 });

  const filename = `${fullName(person).replace(/\s+/g, "-")}.vcf`;
  return new Response(buildVCard(person), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
