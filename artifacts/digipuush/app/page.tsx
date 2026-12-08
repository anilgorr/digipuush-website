import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Bot, FileCode2, ScanSearch } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { FAQSection } from "@/components/FAQSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Marquee } from "@/components/ui/Marquee";
import { ViewportAnimations } from "@/components/ui/ViewportAnimations";
import { CountUp } from "@/components/home/CountUp";
import { HeroChat } from "@/components/home/HeroChat";
import { PromptTicker } from "@/components/home/PromptTicker";
import { ServiceArt } from "@/components/home/ServiceArt";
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
    step: "1",
    title: "Audit your AI visibility",
    body: "We map where you show up, and where you're invisible, across Google and the AI answer engines.",
  },
  {
    step: "2",
    title: "Restructure for extraction",
    body: "Clear, quotable answers and machine-readable schema, so AI systems cite you by name.",
  },
  {
    step: "3",
    title: "Build authority & rankings",
    body: "Technical SEO and citation-worthy content that ranks on Google and earns AI mentions.",
  },
  {
    step: "4",
    title: "Monitor & report",
    body: "Citations and rankings tracked month over month, so you see AI visibility grow.",
  },
];

const whyNow = [
  {
    Icon: Bot,
    tone: "bg-sky",
    title: "AI Overviews answer before the scroll",
    body: "Google AI Overviews increasingly answer queries directly, above the organic results — so ranking #1 no longer guarantees you're seen.",
    href: "/aeo-vs-seo",
    cta: "AEO vs SEO",
  },
  {
    Icon: ScanSearch,
    tone: "bg-peach",
    title: "Research starts in AI chat",
    body: "A growing share of B2B and high-consideration research now begins inside ChatGPT and Perplexity, not a search bar.",
    href: "/geo-vs-seo",
    cta: "Compare GEO vs SEO",
  },
  {
    Icon: BadgeCheck,
    tone: "bg-butter",
    title: "Citation beats ranking",
    body: "Being quoted as the source inside an AI answer carries more trust than a page-two Google ranking ever will.",
    href: "/services/aeo-services",
    cta: "AEO services",
  },
  {
    Icon: FileCode2,
    tone: "bg-sky",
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

const serviceTones: Record<string, string> = {
  "aeo-services": "bg-cobalt",
  "geo-services": "bg-flame",
  "ai-seo": "bg-sun",
  seo: "bg-navy",
};

const stagger = (index: number, step = 110) =>
  ({ "--motion-delay": `${index * step}ms` }) as CSSProperties;

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-sm font-bold ${light ? "text-white" : "text-orange-dark"}`}
    >
      <span aria-hidden="true" className="h-1 w-8 rounded-full bg-flame" />
      {children}
    </p>
  );
}

const h2Class =
  "font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em]";

export default function HomePage() {
  const slugs = getServiceSlugs();
  const featured = ["aeo-services", "geo-services", "ai-seo", "seo"].filter((s) =>
    slugs.includes(s),
  );
  const services = featured.map((slug) => ({ slug, ...getServiceContent(slug) }));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cobalt text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-aurora absolute -right-40 -top-56 h-[38rem] w-[38rem] rounded-full bg-flame opacity-50 blur-[110px]" />
          <div className="animate-aurora absolute -bottom-64 -left-40 h-[36rem] w-[36rem] rounded-full bg-[#5c8dff] opacity-60 blur-[110px] [animation-delay:-9s]" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] bg-[size:26px_26px] [mask-image:radial-gradient(ellipse_at_30%_30%,black,transparent_70%)]" />
          <svg
            viewBox="0 0 800 800"
            className="spin-slow absolute -right-64 top-1/2 hidden h-[56rem] w-[56rem] -translate-y-1/2 lg:block"
          >
            <circle cx="400" cy="400" r="390" fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="3 14" />
            <circle cx="400" cy="400" r="300" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="40 22" />
            <circle cx="400" cy="10" r="9" fill="#ffc53d" />
            <circle cx="140" cy="550" r="7" fill="#fff" />
          </svg>
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-28 pt-16 sm:pt-24 lg:grid-cols-12 lg:gap-10 lg:pb-36">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
              <span aria-hidden="true" className="pulse-soft h-2 w-2 rounded-full bg-sun" />
              AI-first digital marketing, built in Bangalore
            </p>
            <h1 className="mt-7 font-display font-extrabold tracking-[-0.04em]">
              <span className="block text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.02]">
                <span className="block overflow-hidden pb-[0.1em]">
                  <span className="hero-line">Get ranked on</span>
                </span>{" "}
                <span className="block overflow-hidden pb-[0.1em]">
                  <span className="hero-line lg:whitespace-nowrap" style={{ "--d": "120ms" } as CSSProperties}>
                    ChatGPT <br className="sm:hidden" />
                    in <span className="text-sun">90 days.</span>
                  </span>
                </span>
              </span>{" "}
              <span className="relative mt-3 block w-fit overflow-hidden pb-[0.3em] text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-[#ffb08a]">
                <span className="hero-line" style={{ "--d": "260ms" } as CSSProperties}>
                  Or we work for free until you do.
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 20"
                  preserveAspectRatio="none"
                  className="absolute bottom-0 left-0 h-[0.26em] w-full"
                >
                  <path
                    className="hero-underline"
                    pathLength={1}
                    d="M4 13c60-9 120-11 180-7s130 9 212-3"
                    fill="none"
                    stroke="#ffc53d"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/85">
              Rank on Google and get cited by AI. Your buyers ask ChatGPT, Perplexity, Gemini and
              Google AI Overviews who to hire; Digipuush makes sure the answer names you, with
              AEO, GEO and traditional SEO run as one strategy for Indian brands.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="btn-pop inline-flex items-center gap-3 rounded-full bg-flame py-2.5 pl-7 pr-2.5 text-[15px] font-bold text-ink"
              >
                Get a Free AI Visibility Audit
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white">
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-full border-2 border-white/40 px-7 py-3 text-[15px] font-bold text-white transition hover:border-white hover:bg-white hover:text-cobalt"
              >
                Explore services
              </Link>
            </div>
            <p className="mt-8 text-sm font-medium text-white/75">
              Trusted by B2B, SaaS &amp; e-commerce brands across India
            </p>
          </div>

          <div className="lg:col-span-5">
            <HeroChat />
          </div>
        </div>
      </section>

      {/* Stats: white card overlapping the hero */}
      <section className="relative z-10 -mt-16 px-6" data-motion-section>
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 rounded-[2.5rem] bg-white px-6 py-10 shadow-[0_40px_80px_-40px_rgba(31,58,147,0.55)] sm:px-10 sm:py-12 lg:grid-cols-4">
          {statCounters.map((s, i) => (
            <div key={s.label} className="motion-item px-2 sm:px-4" style={stagger(i)}>
              <div className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold leading-none tracking-[-0.04em] text-cobalt">
                {s.prefix}
                <CountUp value={s.value} />
                <span className="text-flame">{s.suffix}</span>
              </div>
              <p className="mt-3 max-w-[13rem] text-sm leading-relaxed text-slate">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Answer engines */}
      <section className="pt-14">
        <p className="px-6 text-center text-sm font-semibold text-slate">
          Optimizing your brand for every answer engine
        </p>
        <Marquee pauseOnHover className="mt-5 [--duration:34s] [--gap:3rem]">
          {platforms.map((name) => (
            <span
              key={name}
              className="whitespace-nowrap font-display text-2xl font-bold tracking-[-0.02em] text-navy/45 transition hover:text-cobalt sm:text-3xl"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </section>

      {/* Buyer prompts */}
      <section className="mt-20 overflow-hidden bg-sky py-20 sm:mt-24 sm:py-28" data-motion-section>
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="flex justify-center">
            <Eyebrow>What your buyers type</Eyebrow>
          </div>
          <h2 className={`motion-item mx-auto mt-5 max-w-3xl text-navy ${h2Class}`}>
            They stopped searching. <span className="text-cobalt">They started asking.</span>
          </h2>
          <p
            className="motion-item mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-slate"
            style={stagger(1)}
          >
            Example prompts from the kinds of categories we work in. When an AI answers one of
            these without naming you, a competitor gets the enquiry.
          </p>
        </div>
        <div className="mt-12">
          <PromptTicker />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 py-20 sm:py-28" data-motion-section>
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Core services</Eyebrow>
              <h2 className={`mt-5 text-navy lg:whitespace-nowrap ${h2Class}`}>
                Found by people. <span className="text-cobalt">Quoted by AI.</span>
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-navy/15 px-5 py-2.5 text-sm font-bold text-navy transition hover:border-cobalt hover:text-cobalt"
            >
              View all services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ slug, frontmatter }, i) => (
              <Link
                key={slug}
                href={`/services/${slug}`}
                className="motion-item card-lift group flex flex-col rounded-[2rem] border border-navy/10 bg-white p-3"
                style={stagger(i)}
              >
                <div
                  className={`overflow-hidden rounded-[1.5rem] ${serviceTones[slug] ?? "bg-cobalt"}`}
                >
                  <div className="card-art aspect-[5/3] p-4">
                    <ServiceArt slug={slug} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-navy">
                    {frontmatter.title.split("|")[0].trim()}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate">
                    {frontmatter.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-orange-dark">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* How we work: slim strip */}
          <div className="motion-item mt-8 rounded-[2rem] bg-peach p-7 sm:p-9" style={stagger(4)}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-navy sm:text-3xl">
                <span className="mr-3 align-middle text-sm font-bold tracking-normal text-orange-dark">
                  How we work
                </span>
                Four steps. <span className="text-orange">No guesswork.</span>
              </h3>
              <Link
                href="/services/aeo-services"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-orange-dark hover:underline"
              >
                See the full process
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative mt-7">
              <div
                aria-hidden="true"
                className="absolute left-5 right-[calc(25%-2.5rem)] top-5 hidden h-[3px] rounded-full bg-white lg:block"
              >
                <div className="line-fill h-full w-full rounded-full bg-flame" />
              </div>
              <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {process.map((p) => (
                  <li key={p.step} className="flex gap-4 lg:block">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-flame font-display text-lg font-extrabold text-ink ring-[6px] ring-peach">
                      {p.step}
                    </span>
                    <div className="lg:mt-4">
                      <h4 className="font-display text-lg font-bold tracking-[-0.01em] text-navy">
                        {p.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Why AI visibility matters */}
      <section className="pb-20 sm:pb-28" data-motion-section>
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>Why AI visibility matters now</Eyebrow>
          <h2 className={`mt-5 max-w-3xl text-navy ${h2Class}`}>
            Search moved. <span className="text-cobalt">Most brands haven&rsquo;t caught up.</span>
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {whyNow.map((w, i) => (
              <div
                key={w.title}
                className={`motion-item card-lift flex flex-col rounded-[2rem] p-8 sm:p-10 ${w.tone}`}
                style={stagger(i)}
              >
                <span className="card-art flex h-14 w-14 items-center justify-center rounded-full bg-white text-cobalt shadow-md">
                  <w.Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-navy">
                  {w.title}
                </h3>
                <p className="mt-3 max-w-md flex-1 text-[15px] leading-relaxed text-navy/75">
                  {w.body}
                </p>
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
      <section id="proof" className="scroll-mt-24 px-4 sm:px-6" data-motion-section>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-cobalt text-white">
          <div
            aria-hidden="true"
            className="animate-aurora pointer-events-none absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-[#5c8dff] opacity-60 blur-[100px]"
          />
          <div className="relative grid gap-12 p-8 sm:p-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <Eyebrow light>Case study &middot; B2B SaaS, Bangalore</Eyebrow>
              <h2 className={`mt-5 ${h2Class}`}>From zero to 40+ AI citations in 5 months</h2>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/85">
                A project management SaaS had strong Google rankings but was invisible in ChatGPT
                and Perplexity answers. We restructured their comparison and feature pages, added
                FAQ schema, and built citation-worthy content around buyer questions.
              </p>
              <Link
                href="/case-studies"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-cobalt transition hover:bg-sun hover:text-ink"
              >
                Read the case studies
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-white p-6 text-navy shadow-2xl sm:p-8">
                <div className="flex items-center justify-between text-xs font-semibold text-slate">
                  <span>AI citations, month 0 to month 5</span>
                  <span>Illustrative trend</span>
                </div>
                <svg viewBox="0 0 400 150" className="mt-3 w-full" aria-hidden="true">
                  <g stroke="#e7e9ee" strokeWidth="1">
                    <path d="M0 149h400M0 100h400M0 50h400" />
                  </g>
                  <path
                    className="draw-path"
                    pathLength={1}
                    d="M6 142C70 140 100 128 150 112s80-30 120-58 70-38 124-46"
                    fill="none"
                    stroke="#ff6b35"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <circle className="pulse-soft" cx="394" cy="8" r="7" fill="#1f3a93" />
                </svg>
                <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-line pt-6">
                  {caseMetrics.map((m, i) => (
                    <div key={m.label} className="motion-item" style={stagger(i, 160)}>
                      <dd className="font-display text-3xl font-extrabold tracking-[-0.03em] text-cobalt sm:text-5xl">
                        {m.value}
                      </dd>
                      <dt className="mt-2 text-xs leading-relaxed text-slate sm:text-sm">
                        {m.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research */}
      <section className="px-4 pt-6 sm:px-6" data-motion-section>
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2.5rem] bg-flame p-8 text-ink sm:p-14 lg:grid-cols-12">
          <div className="motion-item relative mx-auto h-56 w-56 lg:col-span-4 sm:h-64 sm:w-64">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#0a0e1a" strokeOpacity="0.15" strokeWidth="14" />
              <circle
                className="ring-path"
                pathLength={100}
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#0a0e1a"
                strokeWidth="14"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-display text-6xl font-extrabold tracking-[-0.04em]">
              78%
            </div>
          </div>
          <div className="motion-item lg:col-span-8" style={stagger(1)}>
            <p className="text-sm font-bold">Original research</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
              New: Digipuush AI Search Readiness Benchmark 2026
            </h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed">
              We analyzed 50 B2B websites across 15 readiness factors. 78% were classified as
              Weak or Very Weak for AI Search Readiness.
            </p>
            <Link
              href="/research/ai-search-readiness-benchmark-2026"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-cobalt"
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
      <section id="pricing" className="scroll-mt-24 bg-sky" data-motion-section>
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <div className="text-center">
            <div className="flex justify-center">
              <Eyebrow>Pricing</Eyebrow>
            </div>
            <h2 className={`mx-auto mt-5 max-w-4xl text-navy ${h2Class}`}>
              Two packages. <span className="text-cobalt">Prices on the page.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-slate">
              Simple, transparent monthly packages. Not sure what AEO should cost? Our guide to{" "}
              <Link
                href="/blog/aeo-services-cost-india"
                className="font-semibold text-orange-dark hover:underline"
              >
                AEO services cost in India
              </Link>{" "}
              breaks down typical agency pricing tiers so you can judge these packages against
              the market.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2">
            {[siteConfig.pricing.aeoGeo, siteConfig.pricing.seoAeoGeo].map((plan, i) => {
              const highlighted = "highlighted" in plan && plan.highlighted;
              return (
                <div
                  key={plan.name}
                  className={`motion-item card-lift flex flex-col rounded-[2.5rem] p-8 sm:p-11 ${
                    highlighted ? "bg-cobalt text-white" : "bg-white text-navy"
                  }`}
                  style={stagger(i, 160)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                    {highlighted && (
                      <span className="rounded-full bg-sun px-3.5 py-1.5 text-xs font-bold text-ink">
                        Most popular
                      </span>
                    )}
                  </div>
                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="font-display text-6xl font-extrabold tracking-[-0.04em] sm:text-7xl">
                      {plan.price}
                    </span>
                    <span className={highlighted ? "text-white/80" : "text-slate"}>
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={`mt-5 flex-1 text-[15px] leading-relaxed ${highlighted ? "text-white/85" : "text-slate"}`}
                  >
                    {plan.description}
                  </p>
                  <Link
                    href="/pricing"
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold transition ${
                      highlighted
                        ? "bg-flame text-ink hover:bg-white"
                        : "bg-navy text-white hover:bg-cobalt"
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
      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <FAQSection faqs={homeFaqs} layout="split" />
      </section>

      <CTABanner />
      <ViewportAnimations />
    </>
  );
}
