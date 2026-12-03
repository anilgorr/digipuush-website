import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LastUpdated } from "@/components/LastUpdated";
import { AuthorBox } from "@/components/AuthorBox";
import { FAQSection } from "@/components/FAQSection";
import { CTABanner } from "@/components/CTABanner";
import { JsonLd } from "@/components/JsonLd";
import { MDXContent } from "@/components/MDXContent";
import { PlatformCloud } from "@/components/PlatformCloud";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { LeadForm } from "@/components/LeadForm";
import { getServiceSlugs, getServiceContent, getRelatedPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { withSocial } from "@/lib/metadata";

const LEAD_FORM_SLUGS = new Set(["aeo-services", "geo-services"]);

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

function getData(slug: string) {
  try {
    return getServiceContent(slug);
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getData(slug);
  if (!data) return {};
  return withSocial({
    title: data.frontmatter.metaTitle
      ? { absolute: data.frontmatter.metaTitle }
      : data.frontmatter.title,
    description: data.frontmatter.description,
    alternates: { canonical: `/services/${slug}` },
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getData(slug);
  if (!data) notFound();
  const { frontmatter, content } = data;
  const heading = frontmatter.title.split("|")[0].trim();
  const relatedPosts = frontmatter.related?.length
    ? getRelatedPosts(frontmatter.related, { limit: frontmatter.related.length })
    : [];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: heading,
      description: frontmatter.description,
      provider: {
        "@type": "LocalBusiness",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      areaServed: "IN",
      url: `${siteConfig.url}/services/${slug}`,
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: heading, href: `/services/${slug}` },
        ]}
      />
      <article className="mx-auto max-w-3xl px-6 py-16">
        <LastUpdated date={frontmatter.dateModified} />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
          {heading}
        </h1>
        <div className="mt-8">
          <MDXContent source={content} />
        </div>
        <FAQSection faqs={frontmatter.faqs} />
        {relatedPosts.length > 0 && (
          <nav aria-label="Related guides" className="not-prose mt-12 border-t border-line pt-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-dark">
              Related guides
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {relatedPosts.map((post) => (
                <a
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="rounded-xl border border-line p-4 text-sm font-semibold text-navy transition hover:border-orange hover:text-orange-dark"
                >
                  {post.frontmatter.title}
                </a>
              ))}
            </div>
          </nav>
        )}
        <div className="mt-16">
          <AuthorBox />
        </div>
      </article>
      <PlatformCloud />
      <TestimonialsSection />
      {LEAD_FORM_SLUGS.has(slug) && <LeadForm source={`${heading} page`} />}
      <CTABanner />
    </>
  );
}
