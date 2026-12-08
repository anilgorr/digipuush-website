export type ArticleHeading = {
  label: string;
  id: string;
};

export function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function getArticleHeadings(source: string): ArticleHeading[] {
  return source
    .split("\n")
    .map((line) => line.match(/^##\s+(.+)$/)?.[1]?.trim())
    .filter((label): label is string => Boolean(label))
    .map((label) => ({ label, id: slugifyHeading(label) }));
}

export function ArticleTools({
  takeaways,
  headings,
}: {
  takeaways: string;
  headings: ArticleHeading[];
}) {
  return (
    <div className="not-prose mb-10 space-y-5">
      <aside className="rounded-[1.75rem] bg-peach p-6 sm:p-7">
        <p className="text-sm font-bold text-orange-dark">
          Key takeaways
        </p>
        <p className="mt-2 text-[17px] leading-relaxed text-navy">{takeaways}</p>
      </aside>
      {headings.length > 0 && (
        <nav aria-label="On this page" className="rounded-[1.75rem] bg-sky p-6 sm:p-7 lg:hidden">
          <p className="text-sm font-bold text-orange-dark">
            On this page
          </p>
          <ol className="mt-3 grid gap-2 text-sm text-slate sm:grid-cols-2">
            {headings.map((heading, index) => (
              <li key={heading.id}>
                <a className="hover:text-cobalt hover:underline" href={`#${heading.id}`}>
                  <span className="mr-2 text-xs text-orange-dark">{index + 1}.</span>
                  {heading.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}