import type { Metadata } from "next";
import Link from "next/link";
import { PricingTable } from "@/components/PricingTable";
import { FAQSection } from "@/components/FAQSection";
import { LeadForm } from "@/components/LeadForm";
import { CTABanner } from "@/components/CTABanner";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";
import { withSocial } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = withSocial({
  title: "AEO, GEO & SEO Pricing India",
  description:
    "Digipuush pricing: AEO + GEO packages start at ₹25,000/month, and combined SEO + AEO + GEO packages start at ₹40,000/month.",
  alternates: { canonical: "/pricing" },
});

const faqs = [
  {
    question: "What's the difference between the two packages?",
    answer: "The AEO + GEO package focuses purely on AI visibility — content structuring, schema, and citation building. The SEO + AEO + GEO package adds full technical SEO, on-page optimization, and backlink building on top, for businesses that want both Google rankings and AI visibility from one team.",
  },
  {
    question: "Are there setup fees?",
    answer: "Most engagements include an initial audit and setup phase covered within the first month's fee. Larger websites or complex technical migrations may involve a separate one-time setup quote, which we'll always confirm before starting.",
  },
  {
    question: "Can I upgrade from AEO + GEO to the full package later?",
    answer: "Yes — many clients start with AEO + GEO and add full SEO once they see results. We can transition your package at the start of any billing cycle.",
  },
  {
    question: "Do you offer custom packages for larger businesses?",
    answer: "Yes, for larger websites, multiple locations, or e-commerce catalogs, we scope a custom proposal based on your specific needs. Contact us for a tailored quote.",
  },
];

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AggregateOffer",
    name: "Digipuush SEO, AEO and GEO service packages",
    url: `${siteConfig.url}/pricing`,
    priceCurrency: "INR",
    lowPrice: "25000",
    highPrice: "40000",
    offerCount: 2,
    offers: [
      {
        "@type": "Offer",
        name: siteConfig.pricing.aeoGeo.name,
        price: "25000",
        priceCurrency: "INR",
        url: `${siteConfig.url}/pricing`,
        availability: "https://schema.org/InStock",
        itemOffered: {
          "@type": "Service",
          name: "AEO and GEO services",
          description: siteConfig.pricing.aeoGeo.description,
        },
      },
      {
        "@type": "Offer",
        name: siteConfig.pricing.seoAeoGeo.name,
        price: "40000",
        priceCurrency: "INR",
        url: `${siteConfig.url}/pricing`,
        availability: "https://schema.org/InStock",
        itemOffered: {
          "@type": "Service",
          name: "SEO, AEO and GEO services",
          description: siteConfig.pricing.seoAeoGeo.description,
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Pricing", href: "/pricing" }]}
        eyebrow="Pricing"
        title="Simple, transparent monthly packages"
      >
        <p>
          No hidden fees, no long lock-ins. Choose the package that matches whether you need
          AI visibility alone, or AI visibility combined with full technical SEO.
        </p>
        <p className="text-base">
          Want to see how these compare with the wider market? Read our{" "}
          <Link href="/blog/aeo-services-cost-india">AEO services cost guide</Link> for typical
          Indian agency pricing tiers, or our guide to{" "}
          <Link href="/blog/best-aeo-agencies-india">choosing an AEO agency</Link> for the
          questions to ask before you sign with anyone — including us.
        </p>
      </PageHero>
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <PricingTable />
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-20 sm:pb-28">
        <FAQSection faqs={faqs} />
      </section>
      <LeadForm source="Pricing page" />
      <CTABanner />
    </>
  );
}
