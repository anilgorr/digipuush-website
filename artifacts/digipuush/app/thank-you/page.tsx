import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="relative overflow-hidden bg-cobalt px-6 py-24 text-white sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-aurora absolute -right-40 -top-64 h-[34rem] w-[34rem] rounded-full bg-flame opacity-45 blur-[110px]" />
        <div className="animate-aurora absolute -bottom-72 -left-40 h-[32rem] w-[32rem] rounded-full bg-[#5c8dff] opacity-60 blur-[110px] [animation-delay:-9s]" />
      </div>
      <div className="answer-step relative mx-auto flex max-w-xl flex-col items-center rounded-[2.5rem] bg-white px-8 py-14 text-center text-navy shadow-[0_50px_100px_-30px_rgba(8,16,60,0.7)]">
        <span className="float-a flex h-20 w-20 items-center justify-center rounded-full bg-flame text-ink">
          <CheckCircle2 className="h-10 w-10" />
        </span>
        <h1 className="mt-7 font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
          Thanks — we&apos;ve got your message
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-slate">
          Someone from the Digipuush team will get back to you within one business day with next
          steps for your free AI visibility audit.
        </p>
        <Link
          href="/"
          className="btn-pop mt-8 inline-flex items-center justify-center rounded-full bg-flame px-7 py-3.5 text-sm font-bold text-ink"
        >
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
