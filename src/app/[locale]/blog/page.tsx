import type { Metadata } from "next";
import PageHero, { HERO_IMAGES } from "@/components/PageHero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { listPosts } from "@/lib/cms";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import { graph, itemListSchema, localePath } from "@/lib/schema";
import { postExcerpt, postTitle } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "pa");
  return {
    title: t.nav.blog,
    description: t.blog.subtitle,
    alternates: {
      canonical: `/${locale}/blog`,
      languages: alternatesFor("/blog"),
    },
  };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale = raw;
  const t = getDictionary(locale);
  const posts = await listPosts({ publishedOnly: true });

  return (
    <>
      <JsonLd
        data={graph(
          itemListSchema(
            posts.map((post) => ({
              name: postTitle(post, locale),
              url: localePath(locale, `/blog/${post.slug}`),
            })),
            t.blog.title,
          ),
        )}
      />
      <PageHero
        locale={locale}
        t={t}
        image={HERO_IMAGES.blog}
        eyebrow={t.blog.eyebrow}
        title={t.blog.title}
        description={t.blog.subtitle}
        breadcrumbs={[{ name: t.nav.home, path: "/" }, { name: t.nav.blog }]}
        actions={null}
      />
      <div className="band-white section">
      <div className="container-x">

        {posts.length === 0 ? (
          <p className="text-center text-lg text-fg">{t.blog.noPosts}</p>
        ) : (
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {posts.map((post, index) => (
              <Reveal key={post.id} delay={(index % 2) * 70}>
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="card card-hover flex h-full flex-col overflow-hidden"
                >
                  <SmartImage
                    src={post.coverImage || undefined}
                    alt={postTitle(post, locale)}
                    label={postTitle(post, locale)}
                    className="h-full w-full object-cover"
                    wrapperClassName="aspect-16/9 w-full"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-xl font-bold text-fg">
                      {postTitle(post, locale)}
                    </h2>
                    <p className="mt-2 text-base leading-relaxed text-fg">
                      {postExcerpt(post, locale)}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-brand-600">
                      {t.blog.readMore}
                      <ArrowRight className="h-5 w-5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
      </div>
    </>
  );
}

