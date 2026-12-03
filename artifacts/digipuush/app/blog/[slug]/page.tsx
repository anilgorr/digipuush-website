import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LastUpdated } from "@/components/LastUpdated";
import { AuthorBox } from "@/components/AuthorBox";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { MDXContent } from "@/components/MDXContent";
import { ArticleTools, getArticleHeadings } from "@/components/ArticleTools";
import { getBlogSlugs, getBlogContent, getRelatedPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { withSocial } from "@/lib/metadata";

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
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: frontmatter.title, href: `/blog/${slug}` },
        ]}
      />
      <article className="mx-auto max-w-3xl px-6 py-16">
        <LastUpdated date={frontmatter.dateModified} />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
          {frontmatter.title}
        </h1>
        <div className="mt-8">
          <ArticleTools
            takeaways={
              frontmatter.takeaways ??
              `${frontmatter.description} Digipuush explains the practical steps, trade-offs, and questions that matter for Indian businesses.`
            }
            headings={getArticleHeadings(content)}
          />
          <MDXContent source={content} />
        </div>
        <nav aria-label="Related articles" className="not-prose mt-12 border-t border-line pt-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-dark">
            Related reading
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {getRelatedPosts(frontmatter.related, { exclude: slug }).map((post) => (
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
        {frontmatter.faqs && <FAQSection faqs={frontmatter.faqs} />}
        <div className="mt-16">
          <AuthorBox />
        </div>
      </article>
    </>
  );
}
