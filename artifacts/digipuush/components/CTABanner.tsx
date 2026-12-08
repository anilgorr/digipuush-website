import Link from "next/link";

export function CTABanner({
  title = "Ready to be the answer AI gives?",
  subtitle = "Get a free AI Visibility Audit and see exactly where you stand across Google, ChatGPT, Perplexity, and Gemini.",
  ctaLabel = "Get a Free AI Visibility Audit",
  ctaHref = "/contact",
}: {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="border-t border-white/15 bg-navy text-white">
      <div className="mx-auto grid max-w-7xl items-end gap-10 px-6 py-20 sm:py-28 lg:grid-cols-12">
        <h2 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] lg:col-span-8">
          {title}
        </h2>
        <div className="lg:col-span-4">
          <p className="text-[17px] leading-relaxed text-white/75">{subtitle}</p>
          <Link
            href={ctaHref}
            className="btn-shift mt-7 inline-flex items-center justify-center rounded-[4px] bg-flame px-7 py-4 text-sm font-bold text-ink"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
