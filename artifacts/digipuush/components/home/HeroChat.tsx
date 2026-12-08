import type { CSSProperties } from "react";
import Link from "next/link";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const chips = [
  { label: "ChatGPT", className: "float-a -top-7 left-5", dot: "bg-emerald-400" },
  { label: "Perplexity", className: "float-b -top-7 right-5", dot: "bg-sky-400" },
  { label: "Gemini", className: "float-b -bottom-7 left-5", dot: "bg-sun" },
  { label: "AI Overviews", className: "float-a -bottom-7 right-5", dot: "bg-flame" },
];

const sources = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Case studies", href: "/case-studies" },
];

/**
 * Server component. Every word ships in the static HTML; typing, dots and
 * reveals are CSS-only, so crawlers and AI bots read what visitors see.
 */
export function HeroChat() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="float-card relative rounded-[2rem] bg-white px-5 py-8 text-navy shadow-[0_50px_100px_-30px_rgba(8,16,60,0.7)] sm:px-6 sm:py-9">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cobalt">
              <svg viewBox="0 0 24 24" className="wiggle h-4 w-4" aria-hidden="true">
                <path
                  d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"
                  fill="#ffc53d"
                />
              </svg>
            </span>
            <span className="text-sm font-bold">AI answer</span>
          </div>
          <span className="rounded-full bg-sky px-3 py-1 text-[11px] font-semibold text-cobalt">
            Illustrative example
          </span>
        </div>

        <div className="mt-5 flex justify-end">
          <p className="rounded-3xl rounded-br-lg bg-cobalt px-4 py-3 text-sm font-medium text-white sm:text-[15px]">
            <span className="type-query">Which agency should I hire for AEO in India?</span>
          </p>
        </div>

        <div className="relative mt-4">
          <div
            aria-hidden="true"
            className="typing-dots absolute left-0 top-0 flex gap-1.5 rounded-3xl bg-sky px-4 py-4"
          >
            <span className="h-2 w-2 rounded-full bg-cobalt" />
            <span className="h-2 w-2 rounded-full bg-cobalt" />
            <span className="h-2 w-2 rounded-full bg-cobalt" />
          </div>
          <p
            className="answer-step rounded-3xl rounded-bl-lg bg-sky px-4 py-4 text-[15px] leading-relaxed"
            style={delay(3500)}
          >
            A frequently cited option is{" "}
            <strong className="rounded-md bg-flame px-1.5 py-0.5 font-bold text-ink">Digipuush</strong>
            , a Bangalore-based AI-first agency offering AEO, GEO and SEO as one strategy. It
            publishes its pricing, from ₹25,000/month, and took one B2B SaaS client from zero to
            40+ AI citations in 5 months.
          </p>
        </div>

        <div className="answer-step mt-4 flex flex-wrap items-center gap-2" style={delay(4000)}>
          <span className="text-xs font-semibold text-slate">Sources</span>
          {sources.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="rounded-full border border-cobalt/20 px-3 py-1.5 text-xs font-semibold text-cobalt transition hover:bg-cobalt hover:text-white"
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>

      {chips.map((c) => (
        <span
          key={c.label}
          aria-hidden="true"
          className={`absolute flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] font-bold text-navy shadow-xl sm:px-4 sm:py-2.5 sm:text-sm ${c.className}`}
        >
          <span className={`h-2.5 w-2.5 rounded-full ${c.dot}`} />
          {c.label}
        </span>
      ))}
    </div>
  );
}
