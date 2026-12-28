import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for using the WORLDBUILDING website and services.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="General terms governing the use of the WORLDBUILDING website, concept portfolio, and inquiry tools."
        bgColor="#FAFAF7"
        textColor="#101010"
      />
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6 text-sm leading-relaxed text-[#101010]/80">
          <p><strong>Concept Projects:</strong> Portfolio items labeled &quot;Concept Project&quot; are original demonstration designs created to illustrate UI/UX and technical capabilities and do not represent fabricated client endorsements.</p>
          <p><strong>Quotations &amp; Scope:</strong> Submitting the Build Your Business configurator or contact form initiates a consultation request. Project deliverables, timelines, and pricing are finalized only in a written agreement.</p>
          <p><strong>Intellectual Property:</strong> The WORLDBUILDING name, geometric logo, copy, code, and original visual assets displayed on this website remain the property of WORLDBUILDING.</p>
          <p><strong>Support &amp; Maintenance:</strong> Ongoing technical support is provided strictly according to the agreed project scope and maintenance schedule.</p>
        </div>
      </section>
    </>
  );
}
