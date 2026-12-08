import type { Metadata } from "next";
import { Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";
import { withSocial } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = withSocial({
  title: "About Digipuush & Anil Gorraladaku",
  description:
    "Digipuush is an AI-first digital marketing agency founded by Anil Gorraladaku, based in Bangalore, India.",
  alternates: { canonical: "/about" },
});

export default function AboutPage() {
  const { founder } = siteConfig;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: founder.name,
      jobTitle: "Founder, Digipuush",
      description: founder.bio,
      url: `${siteConfig.url}/about`,
      sameAs: [founder.linkedin, founder.instagram],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]}
        eyebrow="About"
        title="We help brands get found — by people and by AI"
      >
        <p>
          Digipuush is an AI-first digital marketing agency based in Bangalore, India. We help
          brands across the country rank on Google and get cited by ChatGPT, Perplexity,
          Gemini, and Google AI Overviews — treating AI visibility as a core discipline, not an
          afterthought.
        </p>
      </PageHero>
      <section
        className="mx-auto grid max-w-7xl gap-14 px-6 py-16 sm:py-24 lg:grid-cols-12"
        data-motion-section
      >
        <div className="lg:col-span-7">
          <div className="prose-digipuush">
          <h2>Why did Digipuush start focusing on AI visibility?</h2>
          <p>
            As search behavior shifted toward conversational AI tools, we saw well-ranked
            websites getting completely skipped in AI-generated answers because their content
            wasn&apos;t structured for machine extraction. Digipuush was built to close that gap
            for Indian businesses before it becomes a bigger competitive disadvantage.
          </p>
          <h2>What do we believe about digital marketing in 2026?</h2>
          <p>
            We believe SEO, AEO, and GEO are not separate disciplines competing for budget —
            they&apos;re one strategy built on the same technical foundation: fast, crawlable,
            well-structured, honestly written content.
          </p>
        </div>
        </div>
        <div className="lg:col-span-5">
          <div className="motion-item relative overflow-hidden rounded-[2.5rem] bg-cobalt p-8 text-white sm:p-10 lg:sticky lg:top-28">
            <span
              aria-hidden="true"
              className="float-a absolute -right-6 -top-6 h-28 w-28 rounded-full bg-flame"
            />
            <span aria-hidden="true" className="float-b absolute right-24 top-8 h-5 w-5 rounded-full bg-sun" />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white font-display text-2xl font-extrabold text-cobalt">
              AG
            </div>
            <h2 className="relative mt-6 font-display text-3xl font-bold tracking-[-0.02em]">
              {founder.name}
            </h2>
            <p className="relative mt-1 text-sm font-semibold text-sun">{founder.role}</p>
            <p className="relative mt-4 text-[15px] leading-relaxed text-white/85">{founder.bio}</p>
            <div className="relative mt-6 flex flex-col gap-3">
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 break-all text-sm font-semibold text-white hover:text-sun"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={founder.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 break-all text-sm font-semibold text-white hover:text-sun"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-2.5 break-all text-sm font-semibold text-white hover:text-sun"
            >
              <Mail className="h-4 w-4" />
              {siteConfig.contact.email}
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2.5 break-all text-sm font-semibold text-white hover:text-sun"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.contact.phone}
            </a>
            </div>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
