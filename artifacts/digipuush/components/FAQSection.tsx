import { JsonLd } from "./JsonLd";
import type { Faq } from "@/lib/content";

export function FAQSection({ faqs }: { faqs: Faq[] }) {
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

  return (
    <section className="mt-16">
      <JsonLd data={jsonLd} />
      <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-navy sm:text-4xl">
        Frequently asked questions
      </h2>
      <div className="mt-8 divide-y divide-navy/15 border-y border-navy/15">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-navy">
              {faq.question}
              <span className="shrink-0 font-mono text-xl text-orange transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
