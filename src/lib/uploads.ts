import "server-only";

import path from "node:path";

/** Where admin uploads are written. Served at /uploads/<file>. */
export function uploadDir() {
  return process.env.UPLOAD_DIR || path.join(process.cwd(), "public", "uploads");
}
