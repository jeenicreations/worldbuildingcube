import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for WORLDBUILDING digital business solutions website.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How WORLDBUILDING collects, uses, and protects information submitted through this website."
        bgColor="#FAFAF7"
        textColor="#101010"
      />
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6 text-sm leading-relaxed text-[#101010]/80">
          <p><strong>Information We Collect:</strong> When you submit our contact form or Build Your Business configurator, we collect your name, business name, phone number, email address, selected services, goals, timeline, and project description.</p>
          <p><strong>How We Use Information:</strong> Submitted details are used exclusively to respond to your inquiry, prepare requested quotations, and communicate regarding potential or active engagements.</p>
          <p><strong>Data Storage &amp; Security:</strong> Form submissions are validated server-side and stored securely in our configured database with role-based access controls. We never sell your personal information.</p>
          <p><strong>Your Rights:</strong> You may request access to, correction of, or deletion of your submitted inquiry information by contacting our team through the email address configured on the Contact page.</p>
        </div>
      </section>
    </>
  );
}
