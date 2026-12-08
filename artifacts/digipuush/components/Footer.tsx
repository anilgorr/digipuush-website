import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t-2 border-flame bg-navy text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Image
              src="/logo/digipuush-logo-white.png"
              alt="Digipuush"
              width={2377}
              height={867}
              className="h-10 w-auto"
            />
            <p className="mt-3 max-w-xs text-sm" style={{ color: "#a3adc2" }}>
              The AI-first digital marketing agency helping Indian brands get found on Google
              and cited by AI.
            </p>
            <p className="mt-4 text-xs" style={{ color: "#98a2b8" }}>
              Digipuush is a brand of eCom Mantraa
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-flame">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-flame" style={{ color: "#a3adc2" }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-flame">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "About", href: "/about" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "Research", href: "/research" },
                { label: "Pricing", href: "/pricing" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-flame" style={{ color: "#a3adc2" }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-mono text-xs uppercase tracking-widest text-flame">Local Pages</h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.footerLocationLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-flame" style={{ color: "#a3adc2" }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-flame">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm" style={{ color: "#a3adc2" }}>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-flame" />
                <a href={siteConfig.contact.phoneHref} className="hover:text-flame">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-flame" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-flame break-all">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-flame" />
                <span>{siteConfig.contact.address.full}</span>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/70 transition hover:text-flame"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.founder.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/70 transition hover:text-flame"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs sm:flex-row" style={{ borderColor: "#1c2740", color: "#98a2b8" }}>
          <p>&copy; {new Date().getFullYear()} Digipuush. All rights reserved.</p>
          <p>{siteConfig.contact.address.full}</p>
        </div>
      </div>
    </footer>
  );
}
