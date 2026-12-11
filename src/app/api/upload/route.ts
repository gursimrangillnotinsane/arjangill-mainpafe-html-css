import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { guard } from "@/lib/api";
import { T, run } from "@/lib/db";

export const runtime = "nodejs";

const MAX_SIZE = 8 * 1024 * 1024;

// SVG is deliberately not accepted: an uploaded SVG can carry script.

const MIME_EXTENSION: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
};

export async function POST(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  if (!MIME_EXTENSION[file.type]) {
    return NextResponse.json({ error: `Unsupported file type: ${file.type}` }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: "File is larger than 8MB" }, { status: 400 });
  }

  const extension = MIME_EXTENSION[file.type];
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${extension}`;
  // Stored in the database: Vercel has no persistent disk, and this keeps
  // uploads with the rest of the content (and in db:backup).
  await run(`INSERT INTO ${T.uploads} (filename, content_type, data) VALUES (?, ?, ?)`, [
    filename,
    file.type,
    Buffer.from(await file.arrayBuffer()),
  ]);

  return NextResponse.json({ url: `/uploads/${filename}` });
}
