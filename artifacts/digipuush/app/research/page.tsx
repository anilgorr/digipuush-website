import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3 } from "lucide-react";
import { withSocial } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = withSocial({
  title: { absolute: "Digipuush Research | AI Search, AEO & AI Visibility Studies" },
  description:
    "Original Digipuush research on AI search, Answer Engine Optimization, AI visibility and how brands are preparing for answer-engine discovery.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: "Digipuush Research | AI Search, AEO & AI Visibility Studies",
    description:
      "Original Digipuush research on AI search, Answer Engine Optimization, AI visibility and how brands are preparing for answer-engine discovery.",
    url: "/research",
  },
});

export default function ResearchPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Research", href: "/research" },
        ]}
        eyebrow="Original Research"
        title="Digipuush Research"
      >
        <p className="text-xl font-semibold text-white">
          Original research on how search is changing in the age of AI.
        </p>
        <p>
          Digipuush publishes independent research on Answer Engine Optimization, AI search
          readiness, AI visibility and the way websites are adapting for answer engines.
        </p>
      </PageHero>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24" data-motion-section>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-orange-dark">
              Latest study
            </p>
            <h2 className="mt-2 text-2xl font-display font-extrabold tracking-[-0.03em] text-navy sm:text-3xl">
              Research reports
            </h2>
          </div>
          <span className="text-sm text-slate">1 study</span>
        </div>

        <article className="motion-item card-lift group overflow-hidden rounded-[2.5rem] border-2 border-navy/10 bg-white">
          <div className="grid lg:grid-cols-[0.72fr_1.28fr]">
            <div className="flex min-h-64 items-center justify-center bg-cobalt p-8">
              <div className="text-center">
                <BarChart3 className="mx-auto h-10 w-10 text-sun" />
                <div className="mt-5 font-display text-8xl font-extrabold tracking-[-0.04em] text-white">78%</div>
                <p className="mt-2 text-sm font-bold text-sun">
                  Weak or Very Weak
                </p>
              </div>
            </div>
            <div className="p-8 sm:p-10">
              <p className="text-sm font-bold text-orange-dark">
                Original Research · 2026
              </p>
              <h3 className="mt-3 text-2xl font-display font-extrabold tracking-[-0.03em] text-navy sm:text-3xl">
                DigiPuush AI Search Readiness Benchmark 2026
              </h3>
              <p className="mt-4 font-semibold text-navy">
                50 B2B websites. 5 categories. 15 readiness factors.
              </p>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate">
                78% of the websites analyzed were classified as Weak or Very Weak for AI Search
                Readiness under the DigiPuush framework.
              </p>
              <Link
                href="/research/ai-search-readiness-benchmark-2026"
                className="btn-pop mt-7 inline-flex items-center gap-2 rounded-full bg-flame px-6 py-3 text-sm font-bold text-ink"
              >
                Read the Benchmark
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      </section>
    </>
  );
}