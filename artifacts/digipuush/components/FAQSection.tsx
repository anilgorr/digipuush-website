import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { JsonLd } from "./JsonLd";
import type { Faq } from "@/lib/content";

function FaqList({ faqs, animated }: { faqs: Faq[]; animated: boolean }) {
  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => (
        <details
          key={faq.question}
          name="faq"
          open={i === 0}
          className={`faq-item group rounded-[1.75rem] border-2 border-navy/10 bg-white transition-[background-color,border-color,box-shadow] duration-300 hover:border-cobalt/40 open:border-cobalt open:bg-cobalt open:shadow-[0_30px_60px_-30px_rgba(31,58,147,0.7)] ${animated ? "motion-item" : ""}`}
          style={animated ? ({ "--motion-delay": `${i * 90}ms` } as CSSProperties) : undefined}
        >
          <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 sm:gap-6 sm:px-7 sm:py-6 [&::-webkit-details-marker]:hidden">
            <span
              aria-hidden="true"
              className="font-display text-lg font-extrabold text-orange transition-colors group-open:text-sun sm:text-xl"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex-1 font-display text-lg font-bold leading-snug tracking-[-0.01em] text-navy transition-colors group-open:text-white sm:text-xl">
              {faq.question}
            </span>
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky text-cobalt transition-all duration-300 group-hover:bg-cobalt group-hover:text-white group-open:rotate-[135deg] group-open:bg-flame group-open:text-ink group-open:group-hover:bg-sun group-open:group-hover:text-ink"
            >
              <Plus className="h-5 w-5" strokeWidth={2.75} />
            </span>
          </summary>
          <p className="faq-answer px-5 pb-6 text-[15px] leading-relaxed text-slate group-open:text-white/90 sm:pl-[4.6rem] sm:pr-20 sm:text-base">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

export function FAQSection({
  faqs,
  layout = "stacked",
}: {
  faqs: Faq[];
  /** "split" puts the heading and a contact card beside the questions (homepage). */
  layout?: "stacked" | "split";
}) {
  if (!faqs || faqs.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  if (layout === "split") {
    return (
      <section className="grid gap-12 lg:grid-cols-12 lg:gap-10" data-motion-section>
        <JsonLd data={jsonLd} />
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="flex items-center gap-3 text-sm font-bold text-orange-dark">
              <span aria-hidden="true" className="h-1 w-8 rounded-full bg-flame" />
              FAQ
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-navy">
              Frequently asked <span className="text-cobalt">questions</span>
            </h2>
            <p className="mt-5 max-w-sm text-[17px] leading-relaxed text-slate">
              Straight answers about how we work, where we are and what it costs.
            </p>

            <div className="motion-item relative mt-9 overflow-hidden rounded-[2rem] bg-peach p-7 sm:p-8">
              <div aria-hidden="true" className="absolute -right-3 -top-3 h-28 w-28">
                <span className="float-a absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full bg-flame font-display text-3xl font-extrabold text-ink shadow-lg">
                  ?
                </span>
                <span className="float-b absolute right-20 top-16 h-5 w-5 rounded-full bg-sun" />
                <span className="float-b absolute right-12 top-[5.5rem] h-3 w-3 rounded-full bg-cobalt" />
              </div>
              <h3 className="max-w-[14rem] font-display text-2xl font-bold tracking-[-0.02em] text-navy">
                Still have a question?
              </h3>
              <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-navy/75">
                Ask us directly, or start with a free AI Visibility Audit.
              </p>
              <Link
                href="/contact"
                className="btn-pop mt-6 inline-flex items-center gap-3 rounded-full bg-navy py-2 pl-6 pr-2 text-sm font-bold text-white"
              >
                Talk to us
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-flame text-ink">
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <FaqList faqs={faqs} animated />
        </div>
      </section>
    );
  }

  return (
    <section className="mt-16">
      <JsonLd data={jsonLd} />
      <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-navy sm:text-4xl">
        Frequently asked questions
      </h2>
      <div className="mt-8">
        <FaqList faqs={faqs} animated={false} />
      </div>
    </section>
  );
}
