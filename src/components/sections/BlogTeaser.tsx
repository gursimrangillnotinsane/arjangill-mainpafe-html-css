import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import SmartImage from "@/components/SmartImage";
import type { Dictionary, Locale } from "@/lib/i18n";
import { postExcerpt, postTitle, type Post } from "@/lib/types";

export default function BlogTeaser({
  posts,
  locale,
  t,
}: {
  posts: Post[];
  locale: Locale;
  t: Dictionary;
}) {
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="band-white section scroll-mt-20">
      <div className="container-x">
        <SectionTitle eyebrow={t.blog.eyebrow} title={t.blog.title} description={t.blog.subtitle} />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.id} delay={index * 70}>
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
                  <h3 className="font-display text-xl font-bold text-fg">
                    {postTitle(post, locale)}
                  </h3>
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

        <div className="mt-10 flex justify-center">
          <Link href={`/${locale}/blog`} className="btn btn-ghost">
            {t.blog.viewAll}
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
