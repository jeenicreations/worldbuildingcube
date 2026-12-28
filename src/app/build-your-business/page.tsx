import type { Metadata } from "next";
import React from "react";
import { BusinessConfigurator } from "@/components/BusinessConfigurator";

export const metadata: Metadata = {
  title: "Build Your Business",
  description:
    "Interactive 3D business configurator. Select your industry, services, goals, and features to assemble a custom technology plan.",
};

export default function BuildYourBusinessPage() {
  return (
    <div className="pt-20 bg-[#101010] min-h-screen">
      <BusinessConfigurator />
    </div>
  );
}
