import type { CSSProperties } from "react";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Small decorative animated illustrations for the service cards. */
export function ServiceArt({ slug }: { slug: string }) {
  if (slug === "aeo-services") {
    return (
      <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
        <rect x="24" y="14" width="152" height="78" rx="18" fill="#fff" />
        <path d="M52 92l-8 18 26-18z" fill="#fff" />
        <rect x="42" y="32" width="96" height="9" rx="4.5" fill="#c9d6ff" />
        <rect className="pulse-soft" x="42" y="49" width="116" height="11" rx="5.5" fill="#ff6b35" />
        <rect x="42" y="68" width="70" height="9" rx="4.5" fill="#c9d6ff" />
      </svg>
    );
  }
  if (slug === "geo-services") {
    return (
      <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
        <circle cx="100" cy="60" r="42" fill="none" stroke="#1f3a93" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="4 6" />
        <g className="spin-orbit" style={{ transformOrigin: "100px 60px" }}>
          <circle cx="100" cy="18" r="9" fill="#1f3a93" />
          <circle cx="136" cy="81" r="7" fill="#fff" />
          <circle cx="64" cy="81" r="7" fill="#ffc53d" />
        </g>
        <circle cx="100" cy="60" r="18" fill="#0d1526" />
        <path className="wiggle" d="M100 49l2.6 8.4L111 60l-8.4 2.6L100 71l-2.6-8.4L89 60l8.4-2.6z" fill="#ffc53d" />
      </svg>
    );
  }
  if (slug === "ai-seo") {
    return (
      <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
        <rect x="30" y="20" width="110" height="26" rx="13" fill="#fff" />
        <circle cx="48" cy="33" r="6" fill="none" stroke="#1f3a93" strokeWidth="3" />
        <rect x="62" y="29" width="60" height="8" rx="4" fill="#c9d6ff" />
        <rect className="pulse-soft" style={d(300)} x="60" y="56" width="110" height="18" rx="9" fill="#1f3a93" />
        <rect className="pulse-soft" style={d(700)} x="60" y="82" width="84" height="18" rx="9" fill="#ff6b35" />
        <path className="wiggle" d="M38 64l3 9.5 9.5 3-9.5 3-3 9.5-3-9.5-9.5-3 9.5-3z" fill="#0d1526" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
      <rect className="bar-loop" style={d(0)} x="36" y="56" width="24" height="48" rx="8" fill="#fff" />
      <rect className="bar-loop" style={d(250)} x="70" y="40" width="24" height="64" rx="8" fill="#ffc53d" />
      <rect className="bar-loop" style={d(500)} x="104" y="28" width="24" height="76" rx="8" fill="#fff" />
      <rect className="bar-loop" style={d(750)} x="138" y="14" width="24" height="90" rx="8" fill="#ff6b35" />
    </svg>
  );
}
