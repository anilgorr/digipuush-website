import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
import { PageHero } from "@/components/PageHero";
import { ArticleShell } from "@/components/ArticleShell";
import { Eyebrow } from "@/components/Eyebrow";
import { getArticleHeadings } from "@/components/ArticleTools";
import { ServiceArt, serviceTones } from "@/components/home/ServiceArt";
import { ArrowUpRight } from "lucide-react";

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
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: heading, href: `/services/${slug}` },
        ]}
        meta={<LastUpdated date={frontmatter.dateModified} onDark />}
        title={heading}
        asideDesktopOnly
        aside={
          <div
            className={`float-card mx-auto max-w-sm overflow-hidden rounded-[2.5rem] border-4 border-white/25 p-6 shadow-[0_50px_100px_-30px_rgba(8,16,60,0.7)] ${serviceTones[slug] ?? "bg-cobalt-deep"}`}
          >
            <div className="aspect-[5/3]">
              <ServiceArt slug={slug} />
            </div>
          </div>
        }
      />
      <ArticleShell headings={getArticleHeadings(content)}>
        <MDXContent source={content} />
        <FAQSection faqs={frontmatter.faqs} />
        {relatedPosts.length > 0 && (
          <nav aria-label="Related guides" className="not-prose mt-14 border-t-2 border-navy/10 pt-10">
            <Eyebrow>Related guides</Eyebrow>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {relatedPosts.map((post) => (
                <a
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="card-lift group flex flex-col justify-between gap-5 rounded-3xl bg-sky p-5 text-[15px] font-bold leading-snug text-navy"
                >
                  {post.frontmatter.title}
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-cobalt transition-colors group-hover:bg-flame group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              ))}
            </div>
          </nav>
        )}
        <div className="mt-14">
          <AuthorBox />
        </div>
      </ArticleShell>
      <PlatformCloud />
      <TestimonialsSection />
      {LEAD_FORM_SLUGS.has(slug) && <LeadForm source={`${heading} page`} />}
      <CTABanner />
    </>
  );
}
