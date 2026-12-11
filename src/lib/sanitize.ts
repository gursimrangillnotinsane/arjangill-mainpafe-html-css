import sanitize from "sanitize-html";

/**
 * Sanitises admin-authored HTML (blog bodies, product specifications) before it
 * is piped into `dangerouslySetInnerHTML`. Content is trusted, but this closes
 * the stored-XSS hole if admin credentials ever leak.
 *
 * Uses `sanitize-html` (pure JS) rather than DOMPurify: DOMPurify needs jsdom on
 * the server, which crashed every product and blog page on Vercel.
 */
const OPTIONS: sanitize.IOptions = {
  allowedTags: [
    ...sanitize.defaults.allowedTags.filter((tag) => tag !== "style"),
    "img",
    "figure",
    "figcaption",
    "picture",
    "source",
  ],
  allowedAttributes: {
    a: ["href", "name", "target", "rel", "title"],
    img: ["src", "srcset", "alt", "title", "width", "height", "loading"],
    source: ["srcset", "type", "media"],
    th: ["colspan", "rowspan", "scope"],
    td: ["colspan", "rowspan"],
    "*": ["id", "class", "lang", "dir"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["http", "https", "data"] },
  allowProtocolRelative: false,
  transformTags: {
    a: (tagName, attribs) => ({
      tagName,
      attribs:
        attribs.target === "_blank" ? { ...attribs, rel: "noopener noreferrer" } : attribs,
    }),
  },
};

export function sanitizeHtml(html: string) {
  return sanitize(html ?? "", OPTIONS);
}
