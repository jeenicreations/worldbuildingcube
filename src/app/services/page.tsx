import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { FinalCtaSection, ServicesBentoGrid, ProblemsSolutionsSection } from "@/components/HomeSections";

export const metadata: Metadata = {
  title: "All Services",
  description:
    "Explore all 12 WORLDBUILDING services: Software, Mobile Apps, Websites, E-commerce, SEO, Digital Marketing, Google Business Profile, Attendance, CRM, Automation, Social Ads, and Custom Solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="12 Complete Solutions"
        title="All Business Services."
        subtitle="Everything a modern business needs to launch, attract customers, automate operations, and scale — engineered under one cohesive brand."
        bgColor="#D5FF40"
        textColor="#101010"
        primaryCta={{ label: "Build My Business Plan", href: "/build-your-business" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
      <ServicesBentoGrid />
      <ProblemsSolutionsSection />
      <FinalCtaSection />
    </>
  );
}
