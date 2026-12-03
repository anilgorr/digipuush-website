import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Faq = {
  question: string;
  answer: string;
};

export type ServiceFrontmatter = {
  title: string;
  /** Optional <title> override, rendered as-is with no "| Digipuush" suffix. */
  metaTitle?: string;
  description: string;
  /** Blog slugs shown as "Related guides" under the page. */
  related?: string[];
  datePublished: string;
  dateModified: string;
  author: string;
  faqs: Faq[];
};

export type BlogFrontmatter = {
  title: string;
  /**
   * Optional <title> override, rendered as-is with no "| Digipuush" suffix.
   * Use it when the on-page headline is longer than the ~60 characters Google
   * shows in a search result.
   */
  metaTitle?: string;
  description: string;
  /** Blog slugs to show first under "Related reading". */
  related?: string[];
  takeaways?: string;
  datePublished: string;
  dateModified: string;
  author: string;
  faqs?: Faq[];
};

export type CaseStudyFrontmatter = {
  title: string;
  description: string;
  client: string;
  summary: string;
  datePublished: string;
  dateModified: string;
  author: string;
  faqs: Faq[];
};

const SERVICES_DIR = path.join(process.cwd(), "content", "services");
const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const CASE_STUDIES_DIR = path.join(process.cwd(), "content", "case-studies");

export function getServiceSlugs(): string[] {
  return fs
    .readdirSync(SERVICES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getServiceContent(slug: string): {
  frontmatter: ServiceFrontmatter;
  content: string;
} {
  const filePath = path.join(SERVICES_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data as ServiceFrontmatter, content };
}

export function getBlogSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getBlogContent(slug: string): {
  frontmatter: BlogFrontmatter;
  content: string;
} {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data as BlogFrontmatter, content };
}

export function getAllBlogPosts(): Array<{ slug: string; frontmatter: BlogFrontmatter }> {
  return getBlogSlugs()
    .map((slug) => ({ slug, frontmatter: getBlogContent(slug).frontmatter }))
    .sort(
      (a, b) =>
        new Date(b.frontmatter.datePublished).getTime() -
        new Date(a.frontmatter.datePublished).getTime(),
    );
}

/**
 * Posts to link from the foot of a page: the hand-picked `related` slugs
 * first, in the order given, then the newest posts to fill any gap. Unknown
 * slugs are skipped so a typo in frontmatter cannot break the build.
 */
export function getRelatedPosts(
  related: string[] | undefined,
  { exclude, limit = 3 }: { exclude?: string; limit?: number } = {},
): Array<{ slug: string; frontmatter: BlogFrontmatter }> {
  const all = getAllBlogPosts().filter((post) => post.slug !== exclude);
  const picked = (related ?? [])
    .map((slug) => all.find((post) => post.slug === slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));
  const rest = all.filter((post) => !picked.includes(post));
  return [...picked, ...rest].slice(0, limit);
}

export function getCaseStudySlugs(): string[] {
  return fs
    .readdirSync(CASE_STUDIES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getCaseStudyContent(slug: string): {
  frontmatter: CaseStudyFrontmatter;
  content: string;
} {
  const filePath = path.join(CASE_STUDIES_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data as CaseStudyFrontmatter, content };
}

export function getAllCaseStudies(): Array<{
  slug: string;
  frontmatter: CaseStudyFrontmatter;
}> {
  return getCaseStudySlugs()
    .map((slug) => ({ slug, frontmatter: getCaseStudyContent(slug).frontmatter }))
    .sort(
      (a, b) =>
        new Date(b.frontmatter.datePublished).getTime() -
        new Date(a.frontmatter.datePublished).getTime(),
    );
}
