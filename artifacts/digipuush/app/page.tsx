import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { FAQSection } from "@/components/FAQSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Marquee } from "@/components/ui/Marquee";
import { ViewportAnimations } from "@/components/ui/ViewportAnimations";
import { AnswerWindow } from "@/components/home/AnswerWindow";
import { PromptTicker } from "@/components/home/PromptTicker";
import { siteConfig } from "@/lib/site";
import { platforms, statCounters } from "@/lib/social";
import { getServiceSlugs, getServiceContent } from "@/lib/content";
import { withSocial } from "@/lib/metadata";

export const metadata: Metadata = withSocial({
  title: { absolute: "AI-First Digital Marketing Agency in India | Digipuush" },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "AI-First Digital Marketing Agency in India | Digipuush",
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    title: "AI-First Digital Marketing Agency in India | Digipuush",
    description: siteConfig.description,
  },
});

const homeFaqs = [
  {
    question: "What makes Digipuush different from a traditional SEO agency?",
    answer:
      "Digipuush was built AI-first: every page, schema, and content decision is optimized for AI answer engines (ChatGPT, Perplexity, Gemini, Google AI Overviews) in addition to traditional Google rankings, rather than treating AI visibility as an afterthought.",
  },
  {
    question: "Where is Digipuush based and who do you work with?",
    answer:
      "Digipuush is based in Bangalore, Karnataka, and works with businesses across India, from local Bangalore companies to national B2B and e-commerce brands.",
  },
  {
    question: "How much do Digipuush's packages cost?",
    answer:
      "Our AEO + GEO package starts at ₹25,000/month, and our combined SEO + AEO + GEO package starts at ₹40,000/month. See our pricing page for the full breakdown.",
  },
  {
    question: "Who founded Digipuush?",
    answer:
      "Digipuush was founded by Anil Gorraladaku, who has spent over a decade in Indian digital marketing and now focuses on AEO and GEO strategy for Indian brands.",
  },
];

const process = [
  {
    step: "01",
    title: "Audit your AI visibility",
    body: "We map exactly where you show up — and where you're invisible — across Google, ChatGPT, Perplexity, Gemini, and AI Overviews.",
  },
  {
    step: "02",
    title: "Restructure for extraction",
    body: "We rewrite content into clear, quotable answers and add machine-readable schema so AI systems trust and cite you by name.",
  },
  {
    step: "03",
    title: "Build authority & rankings",
    body: "Technical SEO, on-page optimization, and citation-worthy content that ranks on Google and earns mentions in AI answers.",
  },
  {
    step: "04",
    title: "Monitor & report",
    body: "We track your citations and rankings month over month, so you can see AI visibility grow — not just guess at it.",
  },
];

const whyNow = [
  {
    title: "AI Overviews answer before the scroll",
    body: "Google AI Overviews increasingly answer queries directly, above the organic results — so ranking #1 no longer guarantees you're seen.",
    href: "/aeo-vs-seo",
    cta: "AEO vs SEO",
  },
  {
    title: "Research starts in AI chat",
    body: "A growing share of B2B and high-consideration research now begins inside ChatGPT and Perplexity, not a search bar.",
    href: "/geo-vs-seo",
    cta: "Compare GEO vs SEO",
  },
  {
    title: "Citation beats ranking",
    body: "Being quoted as the source inside an AI answer carries more trust than a page-two Google ranking ever will.",
    href: "/services/aeo-services",
    cta: "AEO services",
  },
  {
    title: "Schema makes you machine-readable",
    body: "Structured data and clear, quotable answers are what let AI systems extract and attribute your content accurately, by name.",
    href: "/services/ai-seo",
    cta: "AI SEO",
  },
];

const caseMetrics = [
  { value: "40+", label: "AI citations across ChatGPT & Perplexity" },
  { value: "62%", label: "Increase in organic signup traffic" },
  { value: "5 mo", label: "To first-page AI visibility" },
];

const stagger = (index: number, step = 80) =>
  ({ "--motion-delay": `${index * step}ms` }) as CSSProperties;

function SourceLabel({
  n,
  children,
  dark = false,
}: {
  n?: number;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <p
      className={`font-mono text-xs uppercase tracking-widest ${dark ? "text-flame" : "text-orange-dark"}`}
    >
      {n ? <span aria-hidden="true">[{n}] </span> : null}
      {children}
    </p>
  );
}

const h2Class =
  "font-display text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em]";

export default function HomePage() {
  const slugs = getServiceSlugs();
  const featured = ["aeo-services", "geo-services", "ai-seo", "seo"].filter((s) =>
    slugs.includes(s),
  );
  const services = featured.map((slug) => ({ slug, ...getServiceContent(slug) }));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-7xl bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:16.666%_100%]"
        />
        <div className="relative mx-auto grid max-w-7xl items-end gap-12 px-6 pb-16 pt-16 sm:pt-24 lg:grid-cols-12 lg:gap-8 lg:pb-24">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-flame">
              AI-first digital marketing, built in Bangalore
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.045em] lg:whitespace-nowrap">
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="hero-line">Rank on Google.</span>
              </span>{" "}
              <span className="block overflow-hidden pb-[0.08em] text-flame">
                <span className="hero-line" style={{ "--d": "140ms" } as CSSProperties}>
                  Get cited by AI.
                </span>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/75">
              Your buyers ask ChatGPT, Perplexity, Gemini and Google AI Overviews who to hire.
              Digipuush makes sure the answer names you — AEO, GEO and traditional SEO, run as
              one strategy for Indian brands.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="btn-shift inline-flex items-center gap-2 rounded-[4px] bg-flame px-7 py-4 text-sm font-bold text-ink"
              >
                Get a Free AI Visibility Audit
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="btn-shift inline-flex items-center gap-2 rounded-[4px] border border-white/30 px-7 py-4 text-sm font-bold text-white"
              >
                Explore services
              </Link>
            </div>
            <p className="mt-8 text-sm text-white/60">
              Trusted by B2B, SaaS &amp; e-commerce brands across India
            </p>
          </div>

          <div className="lg:col-span-5">
            <AnswerWindow />
          </div>
        </div>

        {/* Answer engines */}
        <div className="relative border-t border-white/15">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:gap-8">
            <p className="shrink-0 font-mono text-[11px] uppercase tracking-widest text-white/60">
              Optimizing your brand for every answer engine
            </p>
            <Marquee pauseOnHover className="min-w-0 flex-1 p-0 [--duration:36s] [--gap:2.5rem]">
              {platforms.map((name) => (
                <span
                  key={name}
                  className="whitespace-nowrap font-display text-lg font-semibold text-white/80"
                >
                  {name}
                </span>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      {/* Stats ledger */}
      <section className="border-b border-navy/15" data-motion-section>
        <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
          {statCounters.map((s, i) => (
            <div
              key={s.label}
              className={`motion-item border-navy/15 px-6 py-10 sm:py-14 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              style={stagger(i)}
            >
              <div className="font-display text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-none tracking-[-0.04em] text-navy tabular-nums">
                {s.prefix}
                {s.value}
                <span className="text-orange">{s.suffix}</span>
              </div>
              <p className="mt-3 max-w-[14rem] text-sm leading-relaxed text-slate">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Buyer prompts */}
      <section className="pt-20 sm:pt-28" data-motion-section>
        <div className="mx-auto max-w-7xl px-6">
          <SourceLabel>What your buyers type</SourceLabel>
          <h2 className={`motion-item mt-4 max-w-4xl text-navy ${h2Class}`}>
            They stopped searching. They started asking.
          </h2>
          <p className="motion-item mt-5 max-w-xl text-[17px] leading-relaxed text-slate" style={stagger(1)}>
            Example prompts from the kinds of categories we work in. When an AI answers one of
            these without naming you, a competitor gets the enquiry.
          </p>
        </div>
        <div className="mt-12">
          <PromptTicker />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 pt-20 sm:pt-28" data-motion-section>
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <SourceLabel n={1}>Core services</SourceLabel>
              <h2 className={`mt-4 max-w-3xl text-navy ${h2Class}`}>
                Found by people. Quoted by AI.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-orange-dark hover:underline"
            >
              View all services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="mt-12 border-y border-navy/15">
          {services.map(({ slug, frontmatter }, i) => (
            <Link
              key={slug}
              href={`/services/${slug}`}
              className={`svc-row group block text-navy ${i > 0 ? "border-t border-navy/15" : ""}`}
            >
              <div
                className="motion-item mx-auto grid max-w-7xl items-baseline gap-x-8 gap-y-3 px-6 py-8 sm:py-10 lg:grid-cols-12"
                style={stagger(i)}
              >
                <span className="font-mono text-xs text-orange-dark group-hover:text-flame lg:col-span-1">
                  0{i + 1}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl lg:col-span-5">
                  {frontmatter.title.split("|")[0].trim()}
                </h3>
                <p className="text-[15px] leading-relaxed text-slate transition-colors group-hover:text-white/75 lg:col-span-5">
                  {frontmatter.description}
                </p>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden h-7 w-7 justify-self-end transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 lg:col-span-1 lg:block"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mt-20 bg-mist sm:mt-28" data-motion-section>
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SourceLabel>How we work</SourceLabel>
              <h2 className={`mt-4 text-navy ${h2Class}`}>Four steps. No guesswork.</h2>
              <p className="mt-5 max-w-sm text-[17px] leading-relaxed text-slate">
                A repeatable system for getting you cited.
              </p>
            </div>
          </div>
          <ol className="relative lg:col-span-7">
            <div aria-hidden="true" className="absolute bottom-2 left-0 top-2 w-px bg-navy/15">
              <div className="step-line h-full w-full bg-orange" />
            </div>
            {process.map((p, i) => (
              <li
                key={p.step}
                className={`motion-item relative pl-8 sm:pl-12 ${i > 0 ? "mt-12" : ""}`}
                style={stagger(i)}
              >
                <span className="font-mono text-xs text-orange-dark">{p.step}</span>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-navy sm:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why AI visibility matters */}
      <section className="py-20 sm:py-28" data-motion-section>
        <div className="mx-auto max-w-7xl px-6">
          <SourceLabel>Why AI visibility matters now</SourceLabel>
          <h2 className={`mt-4 max-w-3xl text-navy ${h2Class}`}>
            Search moved. Most brands haven&rsquo;t caught up.
          </h2>
          <div className="mt-12 grid border-l border-t border-navy/15 sm:grid-cols-2">
            {whyNow.map((w, i) => (
              <div
                key={w.title}
                className="motion-item flex flex-col border-b border-r border-navy/15 p-7 sm:p-10"
                style={stagger(i)}
              >
                <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-navy sm:text-2xl">
                  {w.title}
                </h3>
                <p className="mt-3 max-w-md flex-1 text-[15px] leading-relaxed text-slate">{w.body}</p>
                <Link
                  href={w.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-orange-dark hover:underline"
                >
                  {w.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case study */}
      <section id="proof" className="scroll-mt-24 bg-navy text-white" data-motion-section>
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SourceLabel n={3} dark>
              Case study &middot; B2B SaaS, Bangalore
            </SourceLabel>
            <h2 className={`mt-4 ${h2Class}`}>From zero to 40+ AI citations in 5 months</h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/75">
              A project management SaaS had strong Google rankings but was invisible in ChatGPT
              and Perplexity answers. We restructured their comparison and feature pages, added
              FAQ schema, and built citation-worthy content around buyer questions.
            </p>
            <Link
              href="/case-studies"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-flame hover:underline"
            >
              Read the case studies
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <dl className="lg:col-span-5">
            {caseMetrics.map((m, i) => (
              <div
                key={m.label}
                className="motion-item flex items-baseline justify-between gap-6 border-t border-white/20 py-5 last:border-b"
                style={stagger(i)}
              >
                <dt className="max-w-[12rem] text-sm leading-relaxed text-white/70">{m.label}</dt>
                <dd className="font-display text-5xl font-extrabold tracking-[-0.04em] text-flame sm:text-6xl">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Research */}
      <section className="bg-flame text-ink" data-motion-section>
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-16 sm:py-20 lg:grid-cols-12">
          <div className="motion-item font-display text-[clamp(5rem,14vw,11rem)] font-extrabold leading-[0.85] tracking-[-0.05em] lg:col-span-5">
            78%
          </div>
          <div className="motion-item lg:col-span-7" style={stagger(1)}>
            <p className="font-mono text-xs uppercase tracking-widest">Original research</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
              New: Digipuush AI Search Readiness Benchmark 2026
            </h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed">
              We analyzed 50 B2B websites across 15 readiness factors. 78% were classified as
              Weak or Very Weak for AI Search Readiness.
            </p>
            <Link
              href="/research/ai-search-readiness-benchmark-2026"
              className="mt-6 inline-flex items-center gap-2 border-b-2 border-ink pb-1 text-sm font-bold"
            >
              Explore the Research
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-24 border-t border-navy/15 bg-mist" data-motion-section>
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <SourceLabel n={2}>Pricing</SourceLabel>
          <h2 className={`mt-4 max-w-3xl text-navy ${h2Class}`}>
            Two packages. Prices on the page.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate">
            Simple, transparent monthly packages. Not sure what AEO should cost? Our guide to{" "}
            <Link
              href="/blog/aeo-services-cost-india"
              className="font-semibold text-orange-dark hover:underline"
            >
              AEO services cost in India
            </Link>{" "}
            breaks down typical agency pricing tiers so you can judge these packages against the
            market.
          </p>
          <div className="mt-12 grid border border-navy/15 sm:grid-cols-2">
            {[siteConfig.pricing.aeoGeo, siteConfig.pricing.seoAeoGeo].map((plan, i) => {
              const highlighted = "highlighted" in plan && plan.highlighted;
              return (
                <div
                  key={plan.name}
                  className={`motion-item flex flex-col p-8 sm:p-12 ${
                    highlighted ? "bg-navy text-white" : "bg-white text-navy"
                  }`}
                  style={stagger(i, 120)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                    {highlighted && (
                      <span className="bg-flame px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-ink">
                        Most popular
                      </span>
                    )}
                  </div>
                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="font-display text-6xl font-extrabold tracking-[-0.04em] sm:text-7xl">
                      {plan.price}
                    </span>
                    <span className={highlighted ? "text-white/70" : "text-slate"}>
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={`mt-5 max-w-md flex-1 text-[15px] leading-relaxed ${highlighted ? "text-white/75" : "text-slate"}`}
                  >
                    {plan.description}
                  </p>
                  <Link
                    href="/pricing"
                    className={`btn-shift mt-8 inline-flex items-center justify-center gap-2 rounded-[4px] px-6 py-4 text-sm font-bold ${
                      highlighted ? "bg-flame text-ink" : "border border-navy text-navy"
                    }`}
                  >
                    See what&rsquo;s included
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <FAQSection faqs={homeFaqs} />
      </section>

      <CTABanner />
      <ViewportAnimations />
    </>
  );
}
