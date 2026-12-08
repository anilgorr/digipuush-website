import { Marquee } from "@/components/ui/Marquee";

// Example buyer prompts. Illustrative, not client data.
const rowOne = [
  "Best CRM for a 20-person sales team in India?",
  "Which payroll software suits Indian SMEs?",
  "Top D2C skincare brands for oily skin?",
  "Best eye hospital in Bangalore for LASIK?",
  "Which agency should I hire for AEO in India?",
];

const rowTwo = [
  "Best project management tool for startups?",
  "Good ICSE schools in north Bangalore?",
  "Which coaching is best for banking exams?",
  "Best accounting software for exporters?",
  "Which SEO company in Bangalore publishes pricing?",
];

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <Marquee reverse={reverse} pauseOnHover repeat={3} className="p-0 [--duration:55s] [--gap:0rem]">
      {items.map((q) => (
        <span
          key={q}
          className="flex items-center whitespace-nowrap border-r border-navy/15 px-7 py-5 font-mono text-sm text-navy sm:text-base"
        >
          <span aria-hidden="true" className="mr-3 text-orange">
            &rsaquo;
          </span>
          {q}
        </span>
      ))}
    </Marquee>
  );
}

export function PromptTicker() {
  return (
    <div className="border-y border-navy/15">
      <Row items={rowOne} />
      <div className="border-t border-navy/15">
        <Row items={rowTwo} reverse />
      </div>
    </div>
  );
}
