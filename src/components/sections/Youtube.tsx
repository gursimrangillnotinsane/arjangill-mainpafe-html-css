import { Play } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import type { Dictionary } from "@/lib/i18n";
import { youtubeChannel, youtubeVideos } from "@/lib/site";

export default function Youtube({ t }: { t: Dictionary }) {
  return (
    <section id="videos" className="band-white section scroll-mt-20">
      <div className="container-x">
        <SectionTitle
          eyebrow={t.youtube.eyebrow}
          title={t.youtube.title}
          description={t.youtube.subtitle}
        />

        {youtubeVideos.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {youtubeVideos.slice(0, 4).map((video) => (
              <div
                key={video.id}
                className="overflow-hidden rounded-2xl border border-line bg-black"
              >
                <iframe
                  title={video.title}
                  src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="aspect-video w-full"
                />
              </div>
            ))}
          </div>
        ) : (
          <Reveal className="mt-12">
            <a
              href={youtubeChannel}
              target="_blank"
              rel="noreferrer"
              className="card card-hover flex flex-col items-center gap-4 p-10 text-center"
            >
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Play className="h-8 w-8" aria-hidden />
              </span>
              <span className="font-display text-xl font-bold text-fg">{t.youtube.watch}</span>
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
