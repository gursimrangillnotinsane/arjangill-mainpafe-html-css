import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { graph, breadcrumbSchema } from "@/lib/schema";
import type { Locale } from "@/lib/i18n";

export type Crumb = {
  name: string;
  /** Locale-agnostic path, e.g. "/products". Omit for the current page. */
  path?: string;
};

export default function Breadcrumbs({
  items,
  locale,
  className = "",
}: {
  items: Crumb[];
  locale: Locale;
  className?: string;
}) {
  if (items.length === 0) return null;

  const schemaItems = items
    .filter((item): item is Crumb & { path: string } => Boolean(item.path))
    .map((item) => ({ name: item.name, path: item.path }));

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(schemaItems, locale))} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-subtle">
          {items.map((item, index) => {
            const last = index === items.length - 1;
            return (
              <li key={`${item.name}-${index}`} className="flex items-center gap-1.5">
                {item.path && !last ? (
                  <Link
                    href={`/${locale}${item.path === "/" ? "" : item.path}`}
                    className="font-medium hover:text-brand-600"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span className={last ? "font-semibold text-fg" : "font-medium"}>
                    {item.name}
                  </span>
                )}
                {!last ? (
                  <ChevronRight className="h-4 w-4 text-fg/30" aria-hidden />
                ) : null}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
