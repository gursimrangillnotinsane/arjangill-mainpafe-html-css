import Link from "next/link";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import SmartImage from "@/components/SmartImage";
import type { Dictionary, Locale } from "@/lib/i18n";
import {
  packageDescription,
  packageIncludes,
  packageTitle,
  type Package,
} from "@/lib/types";

export default function Packages({
  packages,
  locale,
  t,
  headless = false,
}: {
  packages: Package[];
  locale: Locale;
  t: Dictionary;
  /** Omit the section title when the page hero already shows it. */
  headless?: boolean;
}) {
  if (packages.length === 0) return null;

  return (
    <section id="packages" className="band-grey section scroll-mt-20">
      <div className="container-x">
        {headless ? null : (
          <SectionTitle
            eyebrow={t.packages.eyebrow}
            title={t.packages.title}
            description={t.packages.subtitle}
          />
        )}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.id} delay={(index % 4) * 70}>
              <div className="card flex h-full flex-col overflow-hidden">
                <SmartImage
                  src={pkg.image || undefined}
                  alt={packageTitle(pkg, locale)}
                  label={packageTitle(pkg, locale)}
                  className="h-full w-full object-cover"
                  wrapperClassName="aspect-16/9 w-full"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-fg">
                    {packageTitle(pkg, locale)}
                  </h3>
                  <p className="mt-2 text-base text-fg">{packageDescription(pkg, locale)}</p>
                  <p className="mt-4 text-lg font-bold text-brand-600">
                    {pkg.price || t.products.callForPrice}
                  </p>

                  {packageIncludes(pkg, locale).length > 0 ? (
                    <>
                      <p className="mt-5 text-base font-semibold text-fg">
                        {t.packages.includes}
                      </p>
                      <ul className="mt-3 space-y-2">
                        {packageIncludes(pkg, locale).map((item) => (
                          <li key={item} className="flex gap-3 text-base text-fg">
                            <Check className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}

                  <Link
                    href={`/${locale}#order`}
                    className="btn btn-ghost mt-6 w-full"
                  >
                    {t.actions.enquire}
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
