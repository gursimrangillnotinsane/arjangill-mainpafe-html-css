import fs from "node:fs/promises";
import path from "node:path";
import { uploadDir } from "@/lib/uploads";

export const runtime = "nodejs";

/*
 * `next start` only serves files that were in public/ at build time, so images
 * uploaded through the CMS afterwards would 404 in production. This route
 * serves them from the upload directory instead.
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
