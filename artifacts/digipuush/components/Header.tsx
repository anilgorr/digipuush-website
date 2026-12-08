"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-navy/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo/digipuush-logo-white.png"
            alt="Digipuush"
            width={2377}
            height={867}
            sizes="120px"
            priority
            className="h-9 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-white/85 hover:text-flame">
              Services
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {servicesOpen && (
              <div className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3">
                <div className="grid grid-cols-1 rounded-md border border-navy/15 bg-white p-2 shadow-xl">
                  {siteConfig.nav.services.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-[4px] px-3 py-2 text-sm text-slate hover:bg-navy hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {siteConfig.nav.primary
            .filter((item) => item.label !== "Services")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/85 hover:text-flame"
              >
                {item.label}
              </Link>
            ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="btn-shift inline-flex items-center justify-center rounded-[4px] bg-flame px-5 py-2.5 text-sm font-bold text-ink"
          >
            Get a Free AI Visibility Audit
          </Link>
        </div>

        <button
          className="text-white lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 bg-navy px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            <p className="px-1 pb-1 pt-2 font-mono text-xs uppercase tracking-widest text-flame">
              Services
            </p>
            {siteConfig.nav.services.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[4px] px-2 py-2 text-sm text-white/85 hover:bg-white/10"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="my-2 h-px bg-white/15" />
            {siteConfig.nav.primary
              .filter((item) => item.label !== "Services")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-[4px] px-2 py-2 text-sm text-white/85 hover:bg-white/10"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center justify-center rounded-[4px] bg-flame px-5 py-3 text-sm font-bold text-ink"
              onClick={() => setMobileOpen(false)}
            >
              Get a Free AI Visibility Audit
            </Link>
          </div>
        </div>
      )}
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-[2px] translate-y-full bg-flame" />
    </header>
  );
}
