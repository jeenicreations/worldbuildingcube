import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FinalCtaSection, ProcessTimelineSection, WhyChooseSection } from "@/components/HomeSections";
import { WorldLogo } from "@/components/WorldLogo";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover WORLDBUILDING — one technology partner helping businesses transform through software, mobile apps, websites, SEO, marketing, and automation.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About WORLDBUILDING"
        title="We Don't Just Build Websites. We Build Businesses."
        subtitle="WORLDBUILDING was established to give entrepreneurs and growing organizations a single technology partner for software, mobile applications, websites, search visibility, digital marketing, and operational automation."
        bgColor="#101010"
        textColor="#FFFFFF"
        accentColor="#D5FF40"
        primaryCta={{ label: "Build Your Business", href: "/build-your-business" }}
        secondaryCta={{ label: "Explore Services", href: "/services" }}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2454FF]">
              Our Vision
            </p>
            <h2 className="font-display-archivo text-3xl sm:text-5xl text-[#101010] leading-tight">
              One World. Every Business Solution.
            </h2>
            <p className="text-base leading-relaxed text-[#101010]/75">
              Modern businesses should not waste months coordinating disconnected vendors for websites, mobile apps, SEO, paid advertising, CRM software, and employee management. When design, engineering, and marketing operate as one unified system, execution moves faster and results compound.
            </p>
            <p className="text-base leading-relaxed text-[#101010]/75">
              Every project we deliver prioritizes mobile-first usability, original visual craft, scalable software architecture, and transparent communication from discovery through launch.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#101010] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#D5FF40]"
            >
              Start a Conversation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-[32px] border-2 border-[#101010] bg-[#FAFAF7] p-10 wb-brutal-shadow text-center">
              <WorldLogo variant="primary" size={96} showTagline />
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <ProcessTimelineSection />
      <FinalCtaSection />
    </>
  );
}
