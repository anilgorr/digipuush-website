import type { Metadata } from "next";
import { BlogCard } from "@/components/BlogCard";
import { getAllBlogPosts } from "@/lib/content";
import { withSocial } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = withSocial({
  title: "AEO, GEO & SEO Blog India",
  description:
    "Guides on AEO, GEO, SEO, and digital marketing in India from the Digipuush team.",
  alternates: { canonical: "/blog" },
});

export default function BlogPage() {
  const posts = getAllBlogPosts();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }]}
        eyebrow="Blog"
        title="Guides on AEO, GEO, and digital marketing in India"
      />
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24" data-motion-section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <BlogCard
              key={post.slug}
              slug={post.slug}
              title={post.frontmatter.title}
              description={post.frontmatter.description}
              date={post.frontmatter.datePublished}
              index={i}
              className="motion-item"
              style={{ "--motion-delay": `${(i % 3) * 100}ms` } as React.CSSProperties}
            />
          ))}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
