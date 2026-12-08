import { AnimatedTestimonials } from "@/components/ui/AnimatedTestimonials";
import { testimonials } from "@/lib/social";

export function TestimonialsSection({
  eyebrow = "What clients say",
  title = "Brands that stopped getting skipped",
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="text-center">
          <p className="flex items-center justify-center gap-3 text-sm font-bold text-orange-dark">
            <span aria-hidden="true" className="h-1 w-8 rounded-full bg-flame" />
            {eyebrow}
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-navy">
            {title}
          </h2>
        </div>
        <div className="mt-12">
          <AnimatedTestimonials testimonials={testimonials} />
        </div>
      </div>
    </section>
  );
}
