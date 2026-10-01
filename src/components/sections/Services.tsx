import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import type { Dictionary, Locale } from "@/lib/i18n";
import { servicePages, serviceText } from "@/lib/services";

export default function Services({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="services" className="band-grey section scroll-mt-20">
      <div className="container-x">
        <SectionTitle
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          description={t.services.subtitle}
        />

        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {servicePages.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={(index % 3) * 80}
              className="w-[78%] shrink-0 snap-start sm:w-auto"
            >
              <Link
                href={`/${locale}/services/${service.slug}`}
                className="card card-hover flex h-full flex-col p-7"
              >
                <span className="icon-tile">
                  <Icon name={service.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-fg">
                  {serviceText(service.title, locale)}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-fg">
                  {serviceText(service.short, locale)}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-brand-600">
                  {t.actions.viewDetails}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
