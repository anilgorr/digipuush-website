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
    <section className="px-4 pb-16 sm:px-6 sm:pb-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-cobalt px-6 py-16 text-center text-white sm:px-14 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-aurora absolute -left-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-flame opacity-50 blur-[100px]" />
          <div className="animate-aurora absolute -bottom-48 -right-24 h-[30rem] w-[30rem] rounded-full bg-[#5c8dff] opacity-60 blur-[100px] [animation-delay:-9s]" />
          <span className="float-a absolute left-[8%] top-[18%] hidden h-5 w-5 rounded-full bg-sun sm:block" />
          <span className="float-b absolute bottom-[20%] right-[10%] hidden h-8 w-8 rounded-full border-4 border-white/60 sm:block" />
        </div>
        <h2 className="relative mx-auto max-w-4xl font-display text-[clamp(2.25rem,6vw,4.75rem)] font-extrabold leading-[1] tracking-[-0.04em]">
          {title}
        </h2>
        <p className="relative mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-white/85">
          {subtitle}
        </p>
        <Link
          href={ctaHref}
          className="btn-pop relative mt-9 inline-flex items-center justify-center rounded-full bg-flame px-8 py-4 text-[15px] font-bold text-ink"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
