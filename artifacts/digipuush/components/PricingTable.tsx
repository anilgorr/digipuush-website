import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function PricingTable() {
  const plans = [siteConfig.pricing.aeoGeo, siteConfig.pricing.seoAeoGeo];

  return (
    <div className="grid gap-6 sm:grid-cols-2" data-motion-section>
      {plans.map((plan, i) => {
        const highlighted = "highlighted" in plan && plan.highlighted;
        return (
          <div
            key={plan.name}
            className={`motion-item card-lift flex flex-col rounded-[2.5rem] p-8 sm:p-11 ${
              highlighted
                ? "bg-cobalt text-white"
                : "border-2 border-navy/10 bg-white text-navy"
            }`}
            style={{ "--motion-delay": `${i * 140}ms` } as React.CSSProperties}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-xl font-bold">{plan.name}</h3>
              {highlighted && (
                <span className="rounded-full bg-sun px-3.5 py-1.5 text-xs font-bold text-ink">
                  Most popular
                </span>
              )}
            </div>
            <p className={`mt-3 text-[15px] leading-relaxed ${highlighted ? "text-white/85" : "text-slate"}`}>
              {plan.description}
            </p>
            <div className="mt-7 flex items-baseline gap-2">
              <span className="font-display text-6xl font-extrabold tracking-[-0.04em] sm:text-7xl">
                {plan.price}
              </span>
              <span className={highlighted ? "text-white/80" : "text-slate"}>{plan.period}</span>
            </div>
            <ul className="mt-8 flex-1 space-y-3.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-[15px]">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      highlighted ? "bg-sun text-ink" : "bg-sky text-cobalt"
                    }`}
                  >
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  <span className={highlighted ? "text-white/90" : "text-slate"}>{feature}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold transition ${
                highlighted
                  ? "bg-flame text-ink hover:bg-white"
                  : "bg-navy text-white hover:bg-cobalt"
              }`}
            >
              Talk to us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        );
      })}
    </div>
  );
}
