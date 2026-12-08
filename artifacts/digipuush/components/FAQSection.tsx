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
      <div className="mt-8 space-y-3">
        {faqs.map((faq) => (
          <details key={faq.question} className="group rounded-3xl bg-sky px-6 py-5 transition-colors open:bg-peach">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-navy">
              {faq.question}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xl font-bold text-cobalt transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
