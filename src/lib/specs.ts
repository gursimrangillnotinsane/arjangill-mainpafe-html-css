/*
 * Product specifications are stored as a simple HTML table (the product page
 * styles it). Admins edit them as label/value rows; these helpers convert
 * between the two. Safe to use in the browser and on the server.
 */

export type SpecRow = { label: string; value: string };

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function specsToHtml(rows: SpecRow[]) {
  const clean = rows
    .map((row) => ({ label: row.label.trim(), value: row.value.trim() }))
    .filter((row) => row.label || row.value);
  if (clean.length === 0) return "";
  const body = clean
    .map((row) => `<tr><th>${escapeHtml(row.label)}</th><td>${escapeHtml(row.value)}</td></tr>`)
    .join("");
  return `<table><tbody>${body}</tbody></table>`;
}

/**
 * Reads rows back from stored HTML (browser only, uses DOMParser). Returns
 * null when the HTML is something other than a simple two-column table, so
 * the editor can fall back to raw HTML instead of losing content.
 */
export function htmlToSpecs(html: string): SpecRow[] | null {
  if (!html.trim()) return [];
  if (typeof DOMParser === "undefined") return null;
  const doc = new DOMParser().parseFromString(html, "text/html");
  const rows = [...doc.querySelectorAll("tr")].map((tr) =>
    [...tr.querySelectorAll("th, td")].map((cell) => cell.textContent?.trim() ?? ""),
  );
  const outside = doc.body.textContent?.trim().length ?? 0;
  const inside = rows.flat().join("").length;
  if (rows.length === 0 || rows.some((cells) => cells.length > 2) || outside > inside + 40) return null;
  return rows.map((cells) => ({ label: cells[0] ?? "", value: cells[1] ?? "" }));
}
