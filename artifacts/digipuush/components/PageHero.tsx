import type { CSSProperties, ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Cobalt page header shared by the inner pages. Holds the breadcrumb trail,
 * the page's single H1 and an optional intro, in that DOM order.
 */
export function PageHero({
  crumbs,
  eyebrow,
  meta,
  title,
  children,
  aside,
  asideDesktopOnly = false,
  wide = false,
}: {
  crumbs?: Crumb[];
  eyebrow?: ReactNode;
  meta?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  /** Hide a purely decorative aside below the desktop breakpoint. */
  asideDesktopOnly?: boolean;
  wide?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-cobalt text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-aurora absolute -right-40 -top-64 h-[34rem] w-[34rem] rounded-full bg-flame opacity-45 blur-[110px]" />
        <div className="animate-aurora absolute -bottom-72 -left-40 h-[32rem] w-[32rem] rounded-full bg-[#5c8dff] opacity-60 blur-[110px] [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] bg-[size:26px_26px] [mask-image:radial-gradient(ellipse_at_25%_30%,black,transparent_70%)]" />
        {!aside && (
          <svg
            viewBox="0 0 800 800"
            className="spin-slow absolute -right-72 top-1/2 hidden h-[46rem] w-[46rem] -translate-y-1/2 lg:block"
          >
            <circle cx="400" cy="400" r="390" fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="3 14" />
            <circle cx="400" cy="400" r="290" fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="40 22" />
            <circle cx="400" cy="10" r="10" fill="#ffc53d" />
            <circle cx="150" cy="545" r="8" fill="#fff" />
            <circle cx="110" cy="400" r="12" fill="#ff6b35" />
          </svg>
        )}
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-6 sm:pb-20">
        {crumbs && <Breadcrumbs items={crumbs} onDark />}
        <div className="mt-10 grid items-center gap-12 sm:mt-14 lg:grid-cols-12">
          <div className={aside ? "lg:col-span-7" : wide ? "lg:col-span-10" : "lg:col-span-9"}>
            {meta && <div className="answer-step mb-5">{meta}</div>}
            {eyebrow && (
              <p className="answer-step mb-5 inline-flex items-center gap-2.5 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
                <span aria-hidden="true" className="pulse-soft h-2 w-2 rounded-full bg-sun" />
                {eyebrow}
              </p>
            )}
            <h1
              className="answer-step font-display text-[clamp(2.1rem,4.6vw,3.9rem)] font-extrabold leading-[1.03] tracking-[-0.035em]"
              style={d(80)}
            >
              {title}
            </h1>
            {children && (
              <div
                className="answer-step mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-white/85 [&_a]:font-semibold [&_a]:text-sun [&_a]:underline [&_a]:underline-offset-2"
                style={d(180)}
              >
                {children}
              </div>
            )}
          </div>
          {aside && (
            <div
              className={`answer-step lg:col-span-5 ${asideDesktopOnly ? "hidden lg:block" : ""}`}
              style={d(260)}
            >
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
