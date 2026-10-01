import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import type { Dictionary } from "@/lib/i18n";
import { features } from "@/lib/site";

export default function Features({ t }: { t: Dictionary }) {
  return (
    <section id="features" className="band-white section scroll-mt-20">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">{t.features.eyebrow}</span>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] font-bold tracking-tight text-fg sm:text-5xl lg:text-6xl">
            {t.features.title}
          </h2>
          <p className="mt-5 text-lg text-subtle sm:text-xl">{t.features.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const item = t.features.items[index];
            return (
              <Reveal key={feature.icon} delay={index * 80}>
                <div className="card h-full p-7">
                  <span className="icon-tile">
                    <Icon name={feature.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-fg">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-fg">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
