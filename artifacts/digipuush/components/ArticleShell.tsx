import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import type { ArticleHeading } from "./ArticleTools";

/**
 * Two-column frame for long-form pages: the article on the left, and on
 * desktop a sticky rail with an optional table of contents and a contact card.
 */
export function ArticleShell({
  children,
  headings,
}: {
  children: ReactNode;
  headings?: ArticleHeading[];
}) {
  return (
    <div className="mx-auto grid max-w-7xl gap-14 px-6 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <article className="min-w-0 max-w-3xl">{children}</article>
      <aside className="hidden lg:block">
        <div className="sticky top-28 space-y-5">
          {headings && headings.length > 0 && (
            <nav aria-label="On this page" className="rounded-[1.75rem] bg-sky p-6">
              <p className="text-sm font-bold text-navy">On this page</p>
              <ol className="mt-4 space-y-2.5 text-sm leading-snug text-slate">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className="block border-l-2 border-cobalt/15 pl-3 transition hover:border-flame hover:text-cobalt"
                    >
                      {h.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="relative overflow-hidden rounded-[1.75rem] bg-cobalt p-6 text-white">
            <span
              aria-hidden="true"
              className="float-a absolute -right-4 -top-4 h-20 w-20 rounded-full bg-flame opacity-90"
            />
            <span
              aria-hidden="true"
              className="float-b absolute right-12 top-14 h-4 w-4 rounded-full bg-sun"
            />
            <p className="relative max-w-[11rem] font-display text-xl font-bold leading-tight tracking-[-0.02em]">
              Get a Free AI Visibility Audit
            </p>
            <p className="relative mt-3 text-sm leading-relaxed text-white/85">
              See where you stand across Google, ChatGPT, Perplexity and Gemini.
            </p>
            <Link
              href="/contact"
              className="btn-pop relative mt-5 inline-flex items-center gap-2 rounded-full bg-flame px-5 py-2.5 text-sm font-bold text-ink"
            >
              Talk to us
              <ArrowRight className="btn-arrow h-4 w-4" />
            </Link>
            <p className="relative mt-5 border-t border-white/20 pt-4 text-xs text-white/80">
              Packages from {siteConfig.pricing.aeoGeo.price}
              {siteConfig.pricing.aeoGeo.period}.{" "}
              <Link href="/pricing" className="font-semibold text-sun underline underline-offset-2">
                See pricing
              </Link>
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
