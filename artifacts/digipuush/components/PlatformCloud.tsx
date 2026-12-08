import { Marquee } from "@/components/ui/Marquee";
import { platforms } from "@/lib/social";

export function PlatformCloud({
  heading = "Optimizing your brand for every answer engine",
}: {
  heading?: string;
}) {
  return (
    <section className="bg-sky py-12">
      <p className="mx-auto max-w-6xl px-6 text-center text-sm font-semibold text-slate">
        {heading}
      </p>
      <div className="relative mt-6">
        <Marquee pauseOnHover className="[--duration:32s] [--gap:3rem]">
          {platforms.map((name) => (
            <span
              key={name}
              className="whitespace-nowrap font-display text-2xl font-bold tracking-[-0.02em] text-navy/45 transition hover:text-cobalt sm:text-3xl"
            >
              {name}
            </span>
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-sky to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-sky to-transparent" />
      </div>
    </section>
  );
}
