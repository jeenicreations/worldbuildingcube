import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WorldLogo } from "./WorldLogo";
import { BRAND } from "@/data/worldbuilding";

export function SiteFooter() {
  const year = new Date().getFullYear();

  const serviceLinks = [
    { label: "Software Development", href: "/software-development" },
    { label: "App Development", href: "/app-development" },
    { label: "Website Development", href: "/website-development" },
    { label: "E-commerce Development", href: "/ecommerce-development" },
    { label: "SEO Services", href: "/seo" },
    { label: "Digital Marketing", href: "/digital-marketing" },
    { label: "Google Business Profile", href: "/google-business-profile" },
    { label: "CRM & Automation", href: "/crm-automation" },
  ];

  const companyLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "All Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Industries", href: "/industries" },
    { label: "Build Your Business", href: "/build-your-business" },
    { label: "Contact Us", href: "/contact" },
    { label: "Admin Dashboard", href: "/admin" },
  ];

  return (
    <footer className="bg-[#101010] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex">
              <WorldLogo variant="white" size={40} showTagline />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              {BRAND.statement} One technology partner bringing software, mobile apps, websites, SEO, marketing, and business automation together.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/build-your-business"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D5FF40] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#101010] transition-transform hover:-translate-y-0.5"
              >
                Build My Business
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
              Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Configurable Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
              Contact &amp; Social
            </h3>
            <div className="space-y-2 text-sm text-white/70">
              <p>
                <span className="text-white/40 block text-[10px] uppercase tracking-widest">Email</span>
                <span>{BRAND.contactEmail}</span>
              </p>
              <p>
                <span className="text-white/40 block text-[10px] uppercase tracking-widest">Phone / WhatsApp</span>
                <span>{BRAND.contactPhone || "Configured via environment / Admin"}</span>
              </p>
              <p>
                <span className="text-white/40 block text-[10px] uppercase tracking-widest">Location</span>
                <span>{BRAND.officeLocation}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {Object.entries(BRAND.socialLinks).map(([network, url]) => (
                <a
                  key={network}
                  href={url}
                  target={url.startsWith("http") ? "_blank" : undefined}
                  rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/70 hover:border-[#D5FF40] hover:text-[#D5FF40]"
                >
                  {network}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-white/50">
          <p>&copy; {year} {BRAND.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
