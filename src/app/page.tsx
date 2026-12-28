import React from "react";
import { HeroGallery3D } from "@/components/HeroGallery3D";
import {
  BrandIntroSection,
  CinematicServicesShowcase,
  FinalCtaSection,
  IndustriesPreviewSection,
  PortfolioPreviewSection,
  ProblemsSolutionsSection,
  ProcessTimelineSection,
  ServicesBentoGrid,
  WhyChooseSection,
} from "@/components/HomeSections";
import { BusinessConfigurator } from "@/components/BusinessConfigurator";

export default function HomePage() {
  return (
    <>
      <HeroGallery3D />
      <BrandIntroSection />
      <CinematicServicesShowcase />
      <BusinessConfigurator compact />
      <ServicesBentoGrid />
      <PortfolioPreviewSection />
      <IndustriesPreviewSection />
      <ProblemsSolutionsSection />
      <ProcessTimelineSection />
      <WhyChooseSection />
      <FinalCtaSection />
    </>
  );
}
