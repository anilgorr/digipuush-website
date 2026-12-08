import { Linkedin } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function AuthorBox() {
  const { founder } = siteConfig;
  return (
    <div className="flex flex-col gap-5 rounded-[2rem] bg-sky p-7 sm:flex-row sm:items-start sm:p-8">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cobalt font-display text-xl font-extrabold text-white ring-4 ring-white">
        AG
      </div>
      <div>
        <p className="text-xs font-bold text-orange-dark">
          Written by
        </p>
        <p className="mt-1 font-display text-xl font-bold text-navy">{founder.name}</p>
        <p className="text-sm text-slate">{founder.role}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate">{founder.bio}</p>
        <a
          href={founder.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-cobalt transition hover:bg-cobalt hover:text-white"
        >
          <Linkedin className="h-4 w-4" />
          Connect on LinkedIn
        </a>
      </div>
    </div>
  );
}
