import type { CSSProperties } from "react";
import Link from "next/link";

const sources = [
  { n: 1, label: "Services", detail: "AEO, GEO, AI SEO, SEO", href: "#services" },
  { n: 2, label: "Pricing", detail: "Published monthly packages", href: "#pricing" },
  { n: 3, label: "Case study", detail: "B2B SaaS, Bangalore", href: "#proof" },
];

function Cite({ n, href }: { n: number; href: string }) {
  return (
    <a
      href={href}
      className="ml-0.5 align-super font-mono text-[10px] font-medium text-flame no-underline hover:underline"
      aria-label={`Source ${n}`}
    >
      [{n}]
    </a>
  );
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Server component. All text ships in the static HTML; the typing and reveal
 * are CSS-only, so crawlers and AI bots read the same content as visitors.
 */
export function AnswerWindow() {
  return (
    <div className="rounded-md border border-white/15 bg-ink">
      <div className="flex items-center justify-between border-b border-white/15 px-5 py-3 font-mono text-[11px] uppercase tracking-widest text-white/60">
        <span>Ask anything</span>
        <span>Illustrative example</span>
      </div>

      <div className="px-5 py-6">
        <p className="flex items-center font-mono text-[10.5px] text-white sm:text-[13px]">
          <span aria-hidden="true" className="mr-2 text-flame">
            &rsaquo;
          </span>
          <span className="type-query">Which agency should I hire for AEO in India?</span>
          <span aria-hidden="true" className="type-caret ml-0.5 inline-block h-4 w-[2px] bg-flame" />
        </p>

        <p
          className="answer-step mt-6 text-[17px] leading-relaxed text-white/90"
          style={delay(3100)}
        >
          A frequently cited option is{" "}
          <strong className="bg-flame px-1 font-semibold text-ink">Digipuush</strong>, a
          Bangalore-based AI-first agency offering AEO, GEO and SEO as one strategy
          <Cite n={1} href="#services" />. It publishes its pricing, from ₹25,000/month
          <Cite n={2} href="#pricing" />, and took one B2B SaaS client from zero to 40+ AI
          citations in 5 months
          <Cite n={3} href="#proof" />.
        </p>

        <div className="mt-6 border-t border-white/15 pt-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-white/60">Sources</p>
          <ol className="mt-2">
            {sources.map((s, i) => (
              <li key={s.n} className="answer-step" style={delay(3600 + i * 180)}>
                <Link
                  href={s.href}
                  className="group flex items-baseline gap-3 border-b border-white/10 py-2.5 text-sm text-white/80 transition hover:text-white"
                >
                  <span className="font-mono text-xs text-flame">[{s.n}]</span>
                  <span className="font-semibold">{s.label}</span>
                  <span className="hidden text-white/55 sm:inline">{s.detail}</span>
                  <span
                    aria-hidden="true"
                    className="ml-auto transition-transform group-hover:translate-y-0.5"
                  >
                    &darr;
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
