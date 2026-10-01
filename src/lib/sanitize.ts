import DOMPurify from "isomorphic-dompurify";

/**
 * Sanitises admin-authored HTML (blog bodies, product specifications) before it
 * is piped into `dangerouslySetInnerHTML`. Content is trusted, but this closes
 * the stored-XSS hole if admin credentials ever leak.
 */
export function sanitizeHtml(html: string) {
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ["style", "form", "input", "button"],
    FORBID_ATTR: ["style"],
  });
}
