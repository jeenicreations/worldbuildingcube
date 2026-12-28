import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ServiceDefinition } from "@/data/worldbuilding";
import { PageHero } from "./PageHero";
import { FinalCtaSection } from "./HomeSections";

export function ServiceDetailView({
  service,
  extraSection,
}: {
  service: ServiceDefinition;
  extraSection?: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={service.cinematicWord}
        title={service.title}
        subtitle={service.description}
        bgColor={service.bgColor}
        textColor={service.textColor}
        accentColor={service.accentColor}
        primaryCta={{ label: "Start This Project", href: "/build-your-business" }}
        secondaryCta={{ label: "Talk To Us", href: "/contact" }}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Capabilities */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2454FF]">
                What&apos;s Included
              </p>
              <h2 className="font-display-archivo text-3xl sm:text-4xl text-[#101010]">
                Core Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-3 rounded-2xl border-2 border-[#101010]/10 bg-[#FAFAF7] p-4"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#101010] text-[#D5FF40]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-bold text-[#101010]">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables & Outcomes */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-[26px] border-2 border-[#101010] bg-[#101010] p-6 text-white space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
                  Typical Deliverables
                </h3>
                <ul className="space-y-2.5">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-sm text-white/85">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D5FF40]" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[26px] border-2 border-[#101010]/10 bg-[#D5FF40] p-6 text-[#101010] space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em]">
                  Business Outcomes
                </h3>
                <ul className="space-y-2">
                  {service.outcomes.map((o) => (
                    <li key={o} className="flex items-center gap-2 text-sm font-bold">
                      <Check className="h-4 w-4 shrink-0" />
                      {o}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/build-your-business"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#101010] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  Add To Business Plan
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D5FF40]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {extraSection}

      <FinalCtaSection />
    </>
  );
}
