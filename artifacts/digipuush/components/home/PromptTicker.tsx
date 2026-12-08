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

const dots = ["bg-flame", "bg-cobalt", "bg-sun", "bg-emerald-400", "bg-sky-400"];

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <Marquee reverse={reverse} pauseOnHover repeat={3} className="py-2 [--duration:50s] [--gap:1rem]">
      {items.map((q, i) => (
        <span
          key={q}
          className="flex items-center gap-3 whitespace-nowrap rounded-full bg-white px-6 py-4 text-[15px] font-semibold text-navy shadow-[0_10px_30px_-18px_rgba(31,58,147,0.6)] sm:text-base"
        >
          <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${dots[i % dots.length]}`} />
          {q}
        </span>
      ))}
    </Marquee>
  );
}

export function PromptTicker() {
  return (
    <div>
      <Row items={rowOne} />
      <Row items={rowTwo} reverse />
    </div>
  );
}
