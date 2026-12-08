import type { Metadata } from "next";
import { ServiceCard } from "@/components/ServiceCard";
import { CTABanner } from "@/components/CTABanner";
import { getServiceSlugs, getServiceContent } from "@/lib/content";
import { withSocial } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = withSocial({
  title: "Digital Marketing Services",
  description:
    "Explore Digipuush's full range of digital marketing services: AEO, GEO, AI SEO, traditional SEO, website development, branding, social media, and paid marketing.",
  alternates: { canonical: "/services" },
});

export default function ServicesPage() {
  const slugs = getServiceSlugs();
  const services = slugs.map((slug) => {
    const { frontmatter } = getServiceContent(slug);
    return { slug, frontmatter };
  });

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]}
        eyebrow="Services"
        title="Digital marketing services built for Google and AI search"
      >
        <p>
          Every service below is built on the same foundation: fast, well-structured, fully
          crawlable pages that work for human visitors, Google&apos;s algorithm, and AI answer
          engines at once.
        </p>
      </PageHero>
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24" data-motion-section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ slug, frontmatter }, i) => (
            <ServiceCard
              key={slug}
              slug={slug}
              title={frontmatter.title.split("|")[0].trim()}
              description={frontmatter.description}
              href={`/services/${slug}`}
              className="motion-item"
              style={{ "--motion-delay": `${(i % 4) * 100}ms` } as React.CSSProperties}
            />
          ))}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
