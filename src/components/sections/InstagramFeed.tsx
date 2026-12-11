import { Images, Play } from "lucide-react";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import type { Dictionary } from "@/lib/i18n";
import { getInstagramFeed } from "@/lib/instagram";

/** Latest Instagram posts and reels. Renders nothing until a token is configured. */
export default async function InstagramFeed({
  t,
  limit = 8,
  band = "band-grey",
}: {
  t: Dictionary;
  limit?: number;
  band?: "band-grey" | "band-white";
}) {
  const feed = await getInstagramFeed(limit);
  if (feed.posts.length === 0) return null;

  return (
    <section id="instagram" className={`${band} section scroll-mt-20`}>
      <div className="container-x">
        <SectionTitle
          eyebrow={t.instagram.eyebrow}
          title={t.instagram.title}
          description={t.instagram.subtitle}
        />

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {feed.posts.map((post, index) => (
            <li key={post.id}>
              <Reveal delay={(index % 4) * 50}>
                <a
                  href={post.permalink}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${t.instagram.watch}: ${post.caption.slice(0, 80) || feed.username || "Instagram"}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-surface"
                >
                  {/* Instagram CDN links are signed and short-lived, so they skip next/image. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {post.type !== "IMAGE" ? (
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white">
                      {post.type === "VIDEO" ? (
                        <Play className="h-4 w-4 fill-current" aria-hidden />
                      ) : (
                        <Images className="h-4 w-4" aria-hidden />
                      )}
                    </span>
                  ) : null}
                  {post.caption ? (
                    <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent p-3 pt-10 text-sm leading-snug text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="line-clamp-3">{post.caption}</span>
                    </span>
                  ) : null}
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        {feed.profileUrl ? (
          <div className="mt-10 text-center">
            <a href={feed.profileUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              <Icon name="instagram" className="h-5 w-5" />
              {t.instagram.follow}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
