import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { getAllCaseStudies } from "@/lib/content";
import { withSocial } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = withSocial({
  title: "SEO, AEO & GEO Case Studies",
  description:
    "See how Digipuush has helped Indian businesses grow organic traffic and AI citations through AEO, GEO, and SEO.",
  alternates: { canonical: "/case-studies" },
});

export default function CaseStudiesPage() {
  const caseStudies = getAllCaseStudies();
  const tones = ["bg-sky", "bg-peach", "bg-butter"];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Case Studies", href: "/case-studies" }]}
        eyebrow="Case Studies"
        title="Real results from AEO, GEO, and SEO campaigns"
      />
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24" data-motion-section>
        <div className="space-y-6">
          {caseStudies.map((cs, i) => {
            const heading = cs.frontmatter.title.split("|")[0].trim();
            return (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className={`motion-item card-lift group grid gap-6 rounded-[2.5rem] p-8 sm:p-12 lg:grid-cols-12 lg:items-center ${tones[i % tones.length]}`}
                style={{ "--motion-delay": `${Math.min(i, 3) * 90}ms` } as React.CSSProperties}
              >
                <span
                  aria-hidden="true"
                  className="font-display text-6xl font-extrabold tracking-[-0.04em] text-cobalt/25 lg:col-span-1 lg:text-7xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="lg:col-span-9 lg:pl-6">
                  <p className="inline-block rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-cobalt">
                    {cs.frontmatter.client}
                  </p>
                  <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-navy sm:text-3xl">
                    {heading}
                  </h2>
                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-navy/75">
                    {cs.frontmatter.summary}
                  </p>
                  <span className="mt-5 inline-block text-sm font-bold text-orange-dark">
                    Read the case study
                  </span>
                </div>
                <span className="card-art flex h-16 w-16 items-center justify-center justify-self-start rounded-full bg-white text-navy transition-colors group-hover:bg-flame lg:col-span-2 lg:justify-self-end">
                  <ArrowUpRight className="h-6 w-6" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
