"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Clock,
  Globe,
  Layers,
  MapPin,
  Megaphone,
  Search,
  Share2,
  ShoppingBag,
  Smartphone,
  Users,
  Workflow,
  Check,
  X,
} from "lucide-react";
import {
  ALL_SERVICES,
  CINEMATIC_SHOWCASE,
  INDUSTRIES,
  PORTFOLIO_PROJECTS,
  PROBLEMS_SOLUTIONS,
  PROCESS_STEPS,
  WHY_CHOOSE,
  type ServiceDefinition,
} from "@/data/worldbuilding";
import { GlobeWrapper } from "./GlobeWrapper";
import { PortfolioMockup } from "./PortfolioMockup";

function ServiceIcon({ name, className }: { name: ServiceDefinition["icon"]; className?: string }) {
  const props = { className: className || "h-5 w-5" };
  switch (name) {
    case "code": return <Code2 {...props} />;
    case "smartphone": return <Smartphone {...props} />;
    case "globe": return <Globe {...props} />;
    case "search": return <Search {...props} />;
    case "megaphone": return <Megaphone {...props} />;
    case "shopping-bag": return <ShoppingBag {...props} />;
    case "map-pin": return <MapPin {...props} />;
    case "clock": return <Clock {...props} />;
    case "users": return <Users {...props} />;
    case "workflow": return <Workflow {...props} />;
    case "share-2": return <Share2 {...props} />;
    default: return <Layers {...props} />;
  }
}

export function BrandIntroSection() {
  const lines = [
    { text: "WE DON'T JUST", accent: false },
    { text: "BUILD WEBSITES.", accent: true },
    { text: "WE BUILD", accent: false },
    { text: "BUSINESSES.", accent: true },
  ];

  return (
    <section className="relative overflow-hidden bg-[#101010] text-white py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-2 sm:space-y-3">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
              Single Technology Partner
            </p>
            {lines.map((line, i) => (
              <div key={line.text} className="overflow-hidden">
                <motion.h2
                  initial={{ y: "100%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`font-display-archivo uppercase leading-[0.9] tracking-[-0.04em] ${
                    line.accent ? "text-[#D5FF40]" : "text-white"
                  }`}
                  style={{ fontSize: "clamp(2.2rem, 6.8vw, 5.4rem)" }}
                >
                  {line.text}
                </motion.h2>
              </div>
            ))}
            <p className="pt-5 max-w-xl text-sm sm:text-base leading-relaxed text-white/65">
              Most businesses juggle disconnected freelancers for websites, apps, SEO, ads, and internal tools. WORLDBUILDING unifies everything under one cohesive digital roof.
            </p>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <GlobeWrapper
              wireColor="#D5FF40"
              accentColor="#2454FF"
              activeModules={[
                { id: "m1", color: "#2454FF", label: "Software" },
                { id: "m2", color: "#FF268C", label: "Apps" },
                { id: "m3", color: "#FF641F", label: "Ads" },
                { id: "m4", color: "#00B894", label: "SEO" },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CinematicVisualCard({ kind, accent, fg }: { kind: string; accent: string; fg: string }) {
  const borderClass = fg === "#101010" ? "border-[#101010]/20 bg-white/65" : "border-white/25 bg-black/20";
  return (
    <div className={`relative w-full max-w-md rounded-[28px] border-2 p-5 sm:p-6 backdrop-blur-sm ${borderClass}`}>
      {kind === "software" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono opacity-80">
            <span>&lt;SystemEngine /&gt;</span>
            <span className="rounded-full px-2 py-0.5 text-[10px] font-bold text-[#101010]" style={{ backgroundColor: accent }}>
              ACTIVE
            </span>
          </div>
          <div className="space-y-2 font-mono text-[11px] sm:text-xs opacity-90">
            <div className="rounded-xl bg-black/25 p-3">const pipeline = buildBusiness(&#123;</div>
            <div className="rounded-xl bg-black/25 p-3 pl-6">modules: [&quot;ERP&quot;, &quot;CRM&quot;, &quot;APIs&quot;],</div>
            <div className="rounded-xl bg-black/25 p-3 pl-6">scale: &quot;global-ready&quot;</div>
            <div className="rounded-xl bg-black/25 p-3">&#125;);</div>
          </div>
        </div>
      )}

      {kind === "website" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-current/15 pb-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#101010]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#2454FF]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF268C]" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest">worldbuilding.in</span>
          </div>
          <div className="h-24 rounded-2xl bg-[#101010] p-4 flex flex-col justify-between text-white">
            <span className="h-2 w-16 rounded-full bg-[#D5FF40]" />
            <span className="font-display-archivo text-lg leading-none">CRAFTED FOR SPEED.</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-12 rounded-xl bg-[#101010]/12" />
            <div className="h-12 rounded-xl bg-[#101010]/12" />
            <div className="h-12 rounded-xl bg-[#101010]" />
          </div>
        </div>
      )}

      {kind === "app" && (
        <div className="mx-auto w-[190px] sm:w-[210px] rounded-[34px] border-4 border-[#101010] bg-white p-3 text-[#101010] shadow-xl">
          <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-[#101010]/20" />
          <div className="rounded-2xl bg-[#101010] p-3 text-white mb-2.5">
            <p className="text-[10px] uppercase tracking-wider text-[#D5FF40]">Live App</p>
            <p className="font-display-sora text-sm font-bold mt-1">Mobile Control</p>
          </div>
          <div className="space-y-2">
            <div className="h-10 rounded-xl bg-[#FAFAF7] border border-[#101010]/10 px-3 flex items-center justify-between text-xs font-semibold">
              <span>Bookings</span>
              <span className="h-2 w-2 rounded-full bg-[#00B894]" />
            </div>
            <div className="h-10 rounded-xl bg-[#FAFAF7] border border-[#101010]/10 px-3 flex items-center justify-between text-xs font-semibold">
              <span>Orders</span>
              <span className="h-2 w-2 rounded-full bg-[#FF268C]" />
            </div>
          </div>
        </div>
      )}

      {kind === "seo" && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[#101010]">
            <Search className="h-4 w-4 text-[#00B894]" />
            <span className="text-xs font-semibold">best business solutions near me</span>
          </div>
          {[
            { rank: "#1", width: "92%", label: "Technical Schema Ready" },
            { rank: "#2", width: "78%", label: "Local Maps Optimized" },
            { rank: "#3", width: "64%", label: "Core Web Vitals Fast" },
          ].map((row) => (
            <div key={row.rank} className="rounded-2xl bg-black/20 p-3 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D5FF40] text-xs font-black text-[#101010]">
                {row.rank}
              </span>
              <div className="flex-1 space-y-1.5">
                <p className="text-xs font-semibold">{row.label}</p>
                <div className="h-1.5 rounded-full bg-white/20">
                  <div className="h-1.5 rounded-full bg-[#D5FF40]" style={{ width: row.width }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {kind === "marketing" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-white p-3 text-[#101010]">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#101010]/55">Meta Ads</p>
              <p className="mt-1 font-display-archivo text-lg">REACH</p>
            </div>
            <div className="rounded-2xl bg-[#101010] p-3 text-white">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#D5FF40]">Funnels</p>
              <p className="mt-1 font-display-archivo text-lg">LEADS</p>
            </div>
          </div>
          <div className="flex items-end gap-2 h-24 rounded-2xl bg-black/20 p-3">
            {[28, 42, 36, 58, 52, 74, 68, 94].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md"
                style={{
                  height: `${h}%`,
                  backgroundColor: i > 5 ? "#D5FF40" : "#FFFFFF",
                  opacity: i > 5 ? 1 : 0.65,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {kind === "automation" && (
        <div className="space-y-3">
          {["Lead Captured", "CRM Pipeline Updated", "WhatsApp Trigger Sent", "Follow-Up Scheduled"].map((step, i) => (
            <div key={step} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/8 p-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D5FF40] text-[11px] font-black text-[#101010]">
                {i + 1}
              </span>
              <span className="text-xs sm:text-sm font-semibold">{step}</span>
              <Check className="ml-auto h-4 w-4 text-[#D5FF40]" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function CinematicServicesShowcase() {
  return (
    <div id="cinematic-services">
      {CINEMATIC_SHOWCASE.map((item) => (
        <section
          key={item.key}
          className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
          style={{ backgroundColor: item.bg, color: item.fg }}
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 space-y-4"
              >
                <span
                  className="inline-flex items-center rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{
                    backgroundColor: item.fg === "#101010" ? "#101010" : "rgba(255,255,255,0.16)",
                    color: item.fg === "#101010" ? "#D5FF40" : "#FFFFFF",
                  }}
                >
                  {item.label}
                </span>

                <h2 className="font-display-archivo wb-clamp-massive uppercase">
                  {item.word}
                </h2>

                <h3 className="font-display-sora text-xl sm:text-3xl font-bold max-w-xl leading-tight">
                  {item.headline}
                </h3>

                <p className="max-w-lg text-sm sm:text-base leading-relaxed opacity-85">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {item.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                      style={{
                        borderColor: item.fg === "#101010" ? "rgba(16,16,16,0.28)" : "rgba(255,255,255,0.32)",
                      }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-transform hover:-translate-y-0.5 active:scale-95"
                    style={{
                      backgroundColor: item.fg === "#101010" ? "#101010" : "#FFFFFF",
                      color: item.fg === "#101010" ? "#D5FF40" : "#101010",
                    }}
                  >
                    Explore {item.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="lg:col-span-5 flex justify-center lg:justify-end"
              >
                <div className="w-full flex justify-center lg:justify-end wb-animate-float">
                  <CinematicVisualCard kind={item.key} accent={item.accent} fg={item.fg} />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export function ServicesBentoGrid() {
  return (
    <section className="bg-[#FAFAF7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2454FF]">
              All 12 Core Solutions
            </p>
            <h2 className="mt-2 font-display-archivo wb-clamp-section text-[#101010]">
              Everything Under One Roof.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#101010] underline underline-offset-4 hover:text-[#2454FF]"
          >
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 auto-rows-[minmax(200px,auto)]">
          {ALL_SERVICES.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className={`group relative flex flex-col justify-between rounded-[26px] border-2 border-[#101010]/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#101010] active:scale-[0.99] ${service.bentoSpan}`}
              style={{
                backgroundColor: service.bgColor,
                color: service.textColor,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border"
                  style={{
                    borderColor: service.textColor === "#101010" ? "rgba(16,16,16,0.18)" : "rgba(255,255,255,0.28)",
                    backgroundColor: service.textColor === "#101010" ? "rgba(16,16,16,0.06)" : "rgba(255,255,255,0.12)",
                  }}
                >
                  <ServiceIcon name={service.icon} className="h-5 w-5" />
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/10 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-8 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">
                  {service.cinematicWord}
                </p>
                <h3 className="font-display-sora text-lg sm:text-xl font-bold leading-tight">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed opacity-85 line-clamp-3">
                  {service.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioPreviewSection() {
  const featured = PORTFOLIO_PROJECTS.slice(0, 6);
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF268C]">
              Concept Showcase
            </p>
            <h2 className="mt-2 font-display-archivo wb-clamp-section text-[#101010]">
              Our Work Speaks.
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-[#101010] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#2454FF]"
          >
            Explore All Concepts
            <ArrowUpRight className="h-4 w-4 text-[#D5FF40]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.slug}`}
              className="group block h-[320px] rounded-[24px] border-2 border-[#101010]/10 overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_#101010]"
            >
              <PortfolioMockup project={project} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustriesPreviewSection() {
  return (
    <section className="bg-[#101010] text-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
              Built For Every Sector
            </p>
            <h2 className="mt-2 font-display-archivo wb-clamp-section">
              Industries We Transform.
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D5FF40] hover:underline underline-offset-4"
          >
            See All 12 Industries
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.id}
              href={`/industries#${industry.id}`}
              className="group rounded-[22px] border border-white/12 bg-white/5 p-5 transition-all hover:-translate-y-1 hover:border-[#D5FF40]"
            >
              <span
                className="inline-block h-3 w-8 rounded-full mb-4"
                style={{ backgroundColor: industry.color === "#101010" ? "#D5FF40" : industry.color }}
              />
              <h3 className="font-display-sora text-base sm:text-lg font-bold">
                {industry.name}
              </h3>
              <p className="mt-1.5 text-xs text-white/60 line-clamp-2">
                {industry.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProblemsSolutionsSection() {
  return (
    <section className="bg-[#FAFAF7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF641F]">
            Before → After
          </p>
          <h2 className="mt-2 font-display-archivo wb-clamp-section text-[#101010]">
            Real Business Problems. Clean Digital Solutions.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROBLEMS_SOLUTIONS.map((item) => (
            <div
              key={item.problem}
              className="rounded-[26px] border-2 border-[#101010]/10 bg-white p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-2.5 text-sm text-[#101010]/65">
                  <X className="h-4 w-4 shrink-0 text-[#FF268C] mt-0.5" />
                  <div>
                    <p className="font-bold text-[#101010]">{item.problem}</p>
                    <p className="mt-1 text-xs leading-relaxed">{item.beforeDesc}</p>
                  </div>
                </div>
                <div className="h-px bg-[#101010]/10" />
                <div
                  className="rounded-2xl p-4"
                  style={{ backgroundColor: item.color, color: item.textColor }}
                >
                  <div className="flex items-start gap-2">
                    <Check className="h-4 w-4 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold">{item.solution}</p>
                      <p className="mt-1 text-xs leading-relaxed opacity-90">{item.afterDesc}</p>
                    </div>
                  </div>
                </div>
              </div>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#101010] hover:text-[#2454FF]"
              >
                Explore Solution
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessTimelineSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00B894]">
            Our Process
          </p>
          <h2 className="mt-2 font-display-archivo wb-clamp-section text-[#101010]">
            How We Work.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="group relative rounded-[22px] border-2 border-[#101010]/10 bg-[#FAFAF7] p-5 transition-all hover:-translate-y-1 hover:bg-[#101010] hover:text-white"
            >
              <span
                className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-black text-[#101010]"
                style={{ backgroundColor: step.accent === "#2454FF" || step.accent === "#FF268C" || step.accent === "#00B894" || step.accent === "#FF641F" ? step.accent : "#D5FF40", color: step.accent === "#D5FF40" ? "#101010" : "#FFFFFF" }}
              >
                {step.number}
              </span>
              <h3 className="mt-5 font-display-sora text-lg font-bold">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed opacity-75">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  return (
    <section className="bg-[#FAFAF7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2454FF]">
            Why Partner With Us
          </p>
          <h2 className="mt-2 font-display-archivo wb-clamp-section text-[#101010]">
            Why Choose WORLDBUILDING.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {WHY_CHOOSE.map((item) => (
            <div
              key={item.title}
              className={`rounded-[26px] border-2 border-[#101010]/10 p-6 sm:p-8 flex flex-col justify-between min-h-[175px] ${item.span}`}
              style={{ backgroundColor: item.color, color: item.textColor }}
            >
              <h3 className="font-display-sora text-xl sm:text-2xl font-bold leading-tight">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed opacity-85 max-w-2xl">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#101010] text-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#D5FF40]">
          One World. Every Business Solution.
        </p>
        <h2
          className="mt-4 font-display-archivo uppercase leading-[0.88] tracking-[-0.05em]"
          style={{ fontSize: "clamp(2.4rem, 9.5vw, 7.8rem)" }}
        >
          Let&apos;s Build
          <br />
          <span className="text-[#D5FF40]">Your World.</span>
        </h2>
        <div className="mx-auto mt-8 max-w-md">
          <GlobeWrapper
            wireColor="#D5FF40"
            accentColor="#FF268C"
            className="h-[240px] sm:h-[300px] w-full"
          />
        </div>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/build-your-business"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#D5FF40] px-8 py-4 text-sm font-black uppercase tracking-wider text-[#101010] transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            Start Your Project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white hover:border-white"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
