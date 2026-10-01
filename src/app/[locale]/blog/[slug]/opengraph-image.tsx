import { getPostBySlug } from "@/lib/cms";
import { getDictionary, isLocale } from "@/lib/i18n";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og-card";
import { postExcerpt, postTitle } from "@/lib/types";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

type Params = Promise<{ locale: string; slug: string }>;

export default async function BlogOgImage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const safeLocale = isLocale(locale) ? locale : "en";
  const t = getDictionary(safeLocale);
  const post = await getPostBySlug(slug, { publishedOnly: true });

  if (!post) {
    return renderOgCard({
      eyebrow: t.blog.eyebrow,
      title: t.blog.title,
      subtitle: t.blog.subtitle,
    });
  }

  return renderOgCard({
    eyebrow: t.blog.eyebrow,
    title: postTitle(post, safeLocale),
    subtitle: postExcerpt(post, safeLocale).slice(0, 160),
  });
}
