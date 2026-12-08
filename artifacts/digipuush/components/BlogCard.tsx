import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const tones = ["bg-sky", "bg-peach", "bg-butter"];

export function BlogCard({
  slug,
  title,
  description,
  date,
  index = 0,
  className = "",
  style,
}: {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Position in the list; rotates the card colour. */
  index?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Link
      href={`/blog/${slug}`}
      className={`card-lift group flex flex-col rounded-[2rem] p-7 ${tones[index % tones.length]} ${className}`}
      style={style}
    >
      <div className="flex items-center justify-between gap-4">
        <time
          dateTime={date}
          className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-cobalt"
        >
          {new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        </time>
        <span className="card-art flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy transition-colors group-hover:bg-flame">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <h3 className="mt-6 font-display text-xl font-bold leading-snug tracking-[-0.01em] text-navy">
        {title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/75">{description}</p>
      <span className="mt-6 text-sm font-bold text-orange-dark">Read the guide</span>
    </Link>
  );
}
