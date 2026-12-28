import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { INDUSTRIES } from "@/data/worldbuilding";
import { PageHero } from "@/components/PageHero";
import { FinalCtaSection } from "@/components/HomeSections";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Tailored software, websites, mobile apps, SEO, CRM, and digital marketing solutions for 12 core industries.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="12 Sectors"
        title="Solutions Built For Your Industry."
        subtitle="Every industry has unique customer journeys and operational hurdles. Explore how WORLDBUILDING adapts software, websites, apps, SEO, and marketing for your sector."
        bgColor="#101010"
        textColor="#FFFFFF"
        accentColor="#D5FF40"
        primaryCta={{ label: "Configure My Industry Plan", href: "/build-your-business" }}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.id}
              id={industry.id}
              className="rounded-[26px] border-2 border-[#101010]/10 p-6 sm:p-7 flex flex-col justify-between gap-5"
              style={{ backgroundColor: industry.color, color: industry.textColor }}
            >
              <div className="space-y-3">
                <h2 className="font-display-archivo text-2xl sm:text-3xl">{industry.name}</h2>
                <p className="text-sm leading-relaxed opacity-90">{industry.summary}</p>
                <div className="space-y-2 pt-2">
                  {industry.solutions.map((sol) => (
                    <div key={sol} className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                      <Check className="h-4 w-4 shrink-0" />
                      {sol}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-current/15">
                <div className="flex flex-wrap gap-1.5">
                  {industry.recommendedServices.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-current/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <Link
                  href="/build-your-business"
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider underline underline-offset-4"
                >
                  Build {industry.name} Plan
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
