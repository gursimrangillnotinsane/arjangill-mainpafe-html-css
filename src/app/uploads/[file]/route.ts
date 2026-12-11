import fs from "node:fs/promises";
import path from "node:path";
import { T, get } from "@/lib/db";
import { uploadDir } from "@/lib/uploads";

export const runtime = "nodejs";

/*
 * Serves images uploaded through the CMS. New uploads live in the web_uploads
 * table; older ones may still be files in the upload directory, so fall back
 * to disk when the database has no row.
 */

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
};

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const type = CONTENT_TYPES[path.extname(file).toLowerCase()];
  if (!type || file !== path.basename(file) || file.startsWith(".")) {
    return new Response("Not found", { status: 404 });
  }

  const headers = {
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  };

  const row = await get<{ content_type: string; data: Buffer }>(
    `SELECT content_type, data FROM ${T.uploads} WHERE filename = ?`,
    [file],
  ).catch(() => undefined);
  if (row) {
    return new Response(new Uint8Array(row.data), {
      headers: { ...headers, "Content-Type": row.content_type },
    });
  }

  try {
    const data = await fs.readFile(path.join(uploadDir(), file));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
