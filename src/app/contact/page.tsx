import type { Metadata } from "next";
import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";
import { BRAND } from "@/data/worldbuilding";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project or book a consultation with WORLDBUILDING for software, mobile apps, websites, SEO, marketing, and business automation.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Start a Project"
        title="Let's Talk About Your Business."
        subtitle="Share your goals, timeline, and required services. Our team will respond with clear recommendations and a custom scope."
        bgColor="#FAFAF7"
        textColor="#101010"
      />

      <section className="bg-[#FAFAF7] py-14 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[26px] border-2 border-[#101010] bg-[#101010] p-6 sm:p-8 text-white space-y-6">
              <h2 className="font-display-sora text-2xl font-bold">
                Configurable Contact Channels
              </h2>
              <div className="space-y-4 text-sm text-white/80">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#D5FF40] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/45">Email</p>
                    <p>{BRAND.contactEmail}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#D5FF40] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/45">Phone / WhatsApp</p>
                    <p>{BRAND.contactPhone || "Set NEXT_PUBLIC_COMPANY_PHONE in .env"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#D5FF40] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/45">Office</p>
                    <p>{BRAND.officeLocation}</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-white/45 leading-relaxed">
                Contact information is deliberately kept configurable via environment variables and Admin Settings so no placeholder details are misrepresented as live office records.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
