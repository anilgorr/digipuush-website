import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LastUpdated } from "@/components/LastUpdated";
import { AuthorBox } from "@/components/AuthorBox";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { MDXContent } from "@/components/MDXContent";
import { ArticleTools, getArticleHeadings } from "@/components/ArticleTools";
import { getBlogSlugs, getBlogContent, getRelatedPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { withSocial } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { ArticleShell } from "@/components/ArticleShell";
import { Eyebrow } from "@/components/Eyebrow";
import { CTABanner } from "@/components/CTABanner";
import { ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

function getData(slug: string) {
  try {
    return getBlogContent(slug);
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
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      publishedTime: data.frontmatter.datePublished,
      modifiedTime: data.frontmatter.dateModified,
    },
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getData(slug);
  if (!data) notFound();
  const { frontmatter, content } = data;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: frontmatter.title,
      description: frontmatter.description,
      datePublished: frontmatter.datePublished,
      dateModified: frontmatter.dateModified,
      author: {
        "@type": "Person",
        name: frontmatter.author,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      image: `${siteConfig.url}/opengraph.jpg`,
      mainEntityOfPage: `${siteConfig.url}/blog/${slug}`,
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: frontmatter.title, href: `/blog/${slug}` },
        ]}
        meta={<LastUpdated date={frontmatter.dateModified} onDark />}
        title={frontmatter.title}
        wide
      />
      <ArticleShell headings={getArticleHeadings(content)}>
        <ArticleTools
          takeaways={
            frontmatter.takeaways ??
            `${frontmatter.description} Digipuush explains the practical steps, trade-offs, and questions that matter for Indian businesses.`
          }
          headings={getArticleHeadings(content)}
        />
        <MDXContent source={content} />
        <nav aria-label="Related articles" className="not-prose mt-14 border-t-2 border-navy/10 pt-10">
            <Eyebrow>Related reading</Eyebrow>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {getRelatedPosts(frontmatter.related, { exclude: slug }).map((post) => (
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
        {frontmatter.faqs && <FAQSection faqs={frontmatter.faqs} />}
        <div className="mt-14">
          <AuthorBox />
        </div>
      </ArticleShell>
      <CTABanner />
    </>
  );
}
