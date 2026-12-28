import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";
import { PortfolioBrowser } from "@/components/PortfolioBrowser";
import { FinalCtaSection } from "@/components/HomeSections";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore WORLDBUILDING concept projects spanning e-commerce, real estate, restaurants, mobile apps, CRM dashboards, attendance software, AI apps, and marketing hubs.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Concept Showcase"
        title="Our Work Speaks."
        subtitle="Browse interactive concept designs and technical architectures across websites, mobile applications, business software, CRM dashboards, and AI automation."
        bgColor="#FFFFFF"
        textColor="#101010"
        primaryCta={{ label: "Build Similar Project", href: "/build-your-business" }}
      />
      <PortfolioBrowser />
      <FinalCtaSection />
    </>
  );
}
