import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { siteConfig } from "@/lib/site";

export type Crumb = {
  label: string;
  href: string;
};

export function Breadcrumbs({ items, onDark = false }: { items: Crumb[]; onDark?: boolean }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${siteConfig.url}${item.href}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={onDark ? "" : "border-b border-navy/10 bg-sky"}>
      <JsonLd data={jsonLd} />
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-sm ${
          onDark ? "text-white/75" : "mx-auto max-w-7xl px-6 py-3 text-slate"
        }`}
      >
        {items.map((item, i) => (
          <li key={item.href} className="flex min-w-0 items-center gap-1.5">
            {i > 0 && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 opacity-60" />}
            {i === items.length - 1 ? (
              <span
                aria-current="page"
                className={`truncate font-semibold ${onDark ? "text-white" : "text-navy"}`}
              >
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className={onDark ? "hover:text-sun" : "hover:text-cobalt"}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
