import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceArt, serviceTones } from "@/components/home/ServiceArt";

export function ServiceCard({
  title,
  description,
  href,
  slug,
  className = "",
  style,
}: {
  title: string;
  description: string;
  href: string;
  /** Service slug; picks the card's illustration and colour. */
  slug?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Link
      href={href}
      className={`card-lift group flex flex-col rounded-[2rem] border border-navy/10 bg-white p-3 ${className}`}
      style={style}
    >
      {slug && (
        <div className={`overflow-hidden rounded-[1.5rem] ${serviceTones[slug] ?? "bg-cobalt"}`}>
          <div className="card-art aspect-[5/3] p-4">
            <ServiceArt slug={slug} />
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-navy">{title}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate">{description}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-orange-dark">
          Learn more
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
      </div>
    </Link>
  );
}
