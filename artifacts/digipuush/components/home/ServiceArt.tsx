import type { CSSProperties } from "react";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export const serviceTones: Record<string, string> = {
  "aeo-services": "bg-cobalt",
  "geo-services": "bg-flame",
  "ai-seo": "bg-sun",
  seo: "bg-navy",
  "website-development": "bg-sky",
  "branding-creative": "bg-butter",
  "social-media-marketing": "bg-peach",
  "paid-marketing": "bg-cobalt-deep",
};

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
  if (slug === "website-development") {
    return (
      <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
        <rect x="28" y="14" width="144" height="92" rx="14" fill="#fff" />
        <rect x="28" y="14" width="144" height="22" rx="11" fill="#1f3a93" />
        <circle cx="42" cy="25" r="3.5" fill="#ff6b35" />
        <circle cx="54" cy="25" r="3.5" fill="#ffc53d" />
        <rect className="pulse-soft" x="42" y="48" width="58" height="44" rx="8" fill="#ff6b35" />
        <rect x="110" y="48" width="48" height="9" rx="4.5" fill="#c9d6ff" />
        <rect className="pulse-soft" style={d(500)} x="110" y="65" width="36" height="9" rx="4.5" fill="#c9d6ff" />
        <rect x="110" y="82" width="42" height="10" rx="5" fill="#1f3a93" />
      </svg>
    );
  }
  if (slug === "branding-creative") {
    return (
      <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
        <circle className="pulse-soft" cx="78" cy="56" r="34" fill="#ff6b35" />
        <rect className="wiggle" x="96" y="36" width="56" height="56" rx="12" fill="#1f3a93" />
        <path d="M44 100l22-36 22 36z" fill="#0d1526" />
        <circle cx="158" cy="26" r="8" fill="#ffc53d" stroke="#0d1526" strokeWidth="3" />
      </svg>
    );
  }
  if (slug === "social-media-marketing") {
    return (
      <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
        <rect x="26" y="20" width="96" height="52" rx="16" fill="#1f3a93" />
        <path d="M46 72l-6 16 22-16z" fill="#1f3a93" />
        <rect x="42" y="36" width="60" height="8" rx="4" fill="#fff" />
        <rect x="42" y="51" width="40" height="8" rx="4" fill="#c9d6ff" />
        <rect x="92" y="54" width="82" height="46" rx="16" fill="#fff" />
        <path
          className="pulse-soft"
          d="M133 90c-12-8-17-13-17-19a8 8 0 0 1 17-3 8 8 0 0 1 17 3c0 6-5 11-17 19z"
          fill="#ff6b35"
        />
      </svg>
    );
  }
  if (slug === "paid-marketing") {
    return (
      <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
        <circle cx="92" cy="60" r="44" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="6" />
        <circle cx="92" cy="60" r="28" fill="none" stroke="#ffc53d" strokeWidth="6" />
        <circle className="pulse-soft" cx="92" cy="60" r="11" fill="#ff6b35" />
        <path className="wiggle" d="M118 66l44 14-18 8-8 18z" fill="#fff" />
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
