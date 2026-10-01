import Counter from "@/components/Counter";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import type { Dictionary } from "@/lib/i18n";
import { stats } from "@/lib/site";

export default function Counts({ t }: { t: Dictionary }) {
  return (
    <section id="counts" className="theme-red section relative scroll-mt-20 overflow-hidden">
      <div className="phulkari-overlay" aria-hidden />
      <div className="container-x relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <span className="text-base font-semibold text-white/80">{t.counts.eyebrow}</span>
            <p className="font-display text-5xl leading-none font-bold tracking-tight text-white lg:text-7xl">
              {t.counts.title}
            </p>
            <p className="max-w-sm text-lg leading-relaxed text-white/80">{t.counts.description}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {stats.map((stat, index) => {
                const isYear = "from" in stat;
                const item = t.counts.items[index];
                return (
                  <Reveal
                    key={stat.label}
                    delay={index * 70}
                    className="rounded-3xl bg-white/10 ring-1 ring-white/15 backdrop-blur-sm"
                  >
                    <div className="flex h-full flex-col p-7">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#c8102e]">
                        <Icon name={stat.icon} className="h-5 w-5" />
                      </span>
                      <p className="mt-5 font-display text-5xl font-bold tracking-tight text-white">
                        <Counter value={stat.value} format={isYear ? "plain" : "number"} />
                        {isYear ? null : <span className="text-white/60">+</span>}
                      </p>
                      <p className="mt-2 text-base leading-relaxed text-white/80">
                        <span className="font-semibold">{item?.label ?? stat.label}</span>{" "}
                        {item?.note ?? stat.note}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}
