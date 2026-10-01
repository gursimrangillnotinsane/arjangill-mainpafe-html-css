import { ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import type { Dictionary } from "@/lib/i18n";

export default function Faq({ t }: { t: Dictionary }) {
  return (
    <section id="faq" className="band-white section scroll-mt-20">
      <div className="container-x">
        <SectionTitle eyebrow={t.faq.eyebrow} title={t.faq.title} />

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {t.faq.items.map((item, index) => (
            <Reveal key={item.q} delay={index * 50}>
              <details className="group rounded-2xl border border-line bg-card p-5 transition-colors open:border-brand-500/40 open:bg-brand-50/60 open:shadow-[inset_4px_0_0_0_#e11d2a]">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-fg">
                  {item.q}
                  <ChevronDown
                    className="h-6 w-6 shrink-0 text-brand-600 transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="mt-4 text-base leading-relaxed text-subtle">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
