import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";
import { withSocial } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = withSocial({
  title: "Contact Digipuush Bangalore",
  description:
    "Get in touch with Digipuush for a free AI visibility audit covering Google search and AI answer engines like ChatGPT and Perplexity.",
  alternates: { canonical: "/contact" },
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }]}
        eyebrow="Contact"
        title={<>Let&apos;s talk about your AI visibility</>}
        aside={
          <div className="rounded-[2.5rem] bg-white p-7 text-navy shadow-[0_50px_100px_-30px_rgba(8,16,60,0.7)] sm:p-10">
            <ContactForm />
          </div>
        }
      >
        <p>
          Tell us about your business and goals. We&apos;ll follow up with a free audit of
          your current visibility across Google and AI answer engines.
        </p>
        <ul className="!mt-8 space-y-4 text-base">
          <li className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
              <Phone className="h-4.5 w-4.5 text-sun" />
            </span>
            <a href={siteConfig.contact.phoneHref} className="!text-white !no-underline hover:!text-sun">
              {siteConfig.contact.phone}
            </a>
          </li>
          <li className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
              <Mail className="h-4.5 w-4.5 text-sun" />
            </span>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="break-all !text-white !no-underline hover:!text-sun"
            >
              {siteConfig.contact.email}
            </a>
          </li>
          <li className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
              <MapPin className="h-4.5 w-4.5 text-sun" />
            </span>
            <span className="text-white/90">{siteConfig.contact.address.full}</span>
          </li>
        </ul>
      </PageHero>
    </>
  );
}
