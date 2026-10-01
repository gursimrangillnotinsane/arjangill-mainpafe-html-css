import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { ArrowLeft } from "lucide-react";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import ListenButton from "@/components/ListenButton";
import { getPostBySlug } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { sanitizeHtml } from "@/lib/sanitize";
import { articleSchema, graph } from "@/lib/schema";
import { postContent, postExcerpt, postTitle } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug, { publishedOnly: true });
  if (!post || !isLocale(locale)) return { title: "Post not found" };

  return {
    title: postTitle(post, locale),
    description: postExcerpt(post, locale),
    alternates: {
      canonical: `/${locale}/blog/${slug}`,
      languages: alternatesFor(`/blog/${slug}`),
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const post = await getPostBySlug(slug, { publishedOnly: true });
  if (!post) notFound();

  const t = getDictionary(locale);
  const rawContent = postContent(post, locale);
  const html = sanitizeHtml(await marked.parse(rawContent));
  const title = postTitle(post, locale);
  const spoken = `${title}. ${postExcerpt(post, locale)}. ${rawContent
    .replace(/[#*_>[\]()!-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()}`;

  return (
    <article>
      <JsonLd data={graph(articleSchema(post, locale))} />
      <PageHero
        locale={locale}
        t={t}
        image={post.coverImage || HERO_IMAGES.blog}
        eyebrow={t.blog.eyebrow}
        title={title}
        description={postExcerpt(post, locale) || undefined}
        breadcrumbs={[
          { name: t.nav.home, path: "/" },
          { name: t.nav.blog, path: "/blog" },
          { name: title },
        ]}
        actions={null}
        size="md"
      />
      <div className="band-white section">
        <div className="container-x">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center gap-2 text-base font-semibold text-fg hover:text-brand-600"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden />
              {t.actions.backToBlog}
            </Link>
            <ListenButton text={spoken} label={t.actions.listen} locale={locale} />
          </div>

          <div
            className="prose-article mx-auto mt-10 max-w-3xl"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </article>
  );
}
