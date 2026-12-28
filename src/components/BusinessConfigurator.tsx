"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Layers, Sparkles, X } from "lucide-react";
import {
  CONFIGURATOR_FEATURES,
  CONFIGURATOR_GOALS,
  CONFIGURATOR_INDUSTRIES,
  CONFIGURATOR_SERVICES,
} from "@/data/worldbuilding";
import { GlobeWrapper } from "./GlobeWrapper";

interface BusinessConfiguratorProps {
  compact?: boolean;
}

export function BusinessConfigurator({ compact = false }: BusinessConfiguratorProps) {
  const [step, setStep] = useState(1);
  const [industry, setIndustry] = useState<string>("Startup");
  const [selectedServices, setSelectedServices] = useState<string[]>(["website", "seo"]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>(["Generate Leads"]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["WhatsApp Integration"]);

  // Step 5 form
  const [businessName, setBusinessName] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [timeline, setTimeline] = useState("1–2 Months");
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");

  const [planModalOpen, setPlanModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeServiceObjs = useMemo(
    () => CONFIGURATOR_SERVICES.filter((s) => selectedServices.includes(s.id)),
    [selectedServices]
  );

  const orbitModules = useMemo(
    () =>
      activeServiceObjs.map((s) => ({
        id: s.id,
        color: s.color === "#101010" ? "#FFFFFF" : s.color,
        label: s.module,
      })),
    [activeServiceObjs]
  );

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    if (list.includes(value)) {
      setter(list.filter((i) => i !== value));
    } else {
      setter([...list, value]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "configurator",
          businessName,
          fullName: customerName,
          phone,
          email,
          industry,
          services: activeServiceObjs.map((s) => s.label),
          goals: selectedGoals,
          features: selectedFeatures,
          timeline,
          budget: budget || undefined,
          description: description || `Configured plan for ${industry} business.`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit your business plan.");
      }
      setSubmittedRef(data.id || "WB-PLAN");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const stepLabels = ["Business", "Services", "Goals", "Features", "Submit"];

  return (
    <section
      id="build-your-business"
      className={`relative bg-[#101010] text-white ${compact ? "py-16 sm:py-24" : "py-10 sm:py-16 pb-28"}`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
              <Sparkles className="h-3 w-3" />
              Interactive 3D Configurator
            </p>
            <h2 className="mt-3 font-display-archivo wb-clamp-section text-white">
              Build Your Business. <span className="text-[#D5FF40]">Your Way.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-white/60 max-w-sm">
            Select your services and watch matching 3D modules assemble around your central digital ecosystem. No invented prices — custom scoped to your goals.
          </p>
        </div>

        {/* Main Split Layout: Live 3D Globe + Step Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Central 3D Globe Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-[28px] border border-white/15 bg-white/[0.04] p-5 overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D5FF40]">
                {industry} Ecosystem
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold">
                {selectedServices.length} Modules
              </span>
            </div>

            <GlobeWrapper
              activeModules={orbitModules}
              wireColor="#D5FF40"
              accentColor="#2454FF"
              className="h-[240px] sm:h-[320px] w-full"
            />

            {/* Assembled Module Chips */}
            <div className="mt-3 flex flex-wrap gap-1.5 min-h-[34px]">
              {activeServiceObjs.length === 0 ? (
                <span className="text-xs text-white/45">
                  Select a service to assemble 3D modules...
                </span>
              ) : (
                activeServiceObjs.map((s) => (
                  <motion.span
                    key={s.id}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
                    style={{
                      backgroundColor: s.color === "#101010" ? "#FFFFFF" : s.color,
                      color: s.color === "#101010" ? "#101010" : s.text,
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {s.module}
                  </motion.span>
                ))
              )}
            </div>
          </div>

          {/* Step Controls */}
          <div className="lg:col-span-7 rounded-[28px] border border-white/15 bg-white text-[#101010] p-5 sm:p-8">
            {/* Step Progress Pills */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-4 mb-5 border-b border-[#101010]/10">
              {stepLabels.map((label, idx) => {
                const sNum = idx + 1;
                const active = step === sNum;
                const done = step > sNum;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStep(sNum)}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-colors ${
                      active
                        ? "bg-[#101010] text-[#D5FF40]"
                        : done
                        ? "bg-[#D5FF40] text-[#101010]"
                        : "bg-[#FAFAF7] text-[#101010]/65 hover:bg-[#101010]/8"
                    }`}
                  >
                    <span className="text-[10px] opacity-80">0{sNum}</span>
                    {label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className="min-h-[280px]"
              >
                {step === 1 && (
                  <div className="space-y-4">
                    <h3 className="font-display-sora text-xl sm:text-2xl font-bold">
                      Step 1 — Choose Your Business
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {CONFIGURATOR_INDUSTRIES.map((ind) => {
                        const selected = industry === ind;
                        return (
                          <button
                            key={ind}
                            type="button"
                            onClick={() => setIndustry(ind)}
                            className={`rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-bold transition-all active:scale-95 ${
                              selected
                                ? "border-[#101010] bg-[#D5FF40] text-[#101010] wb-brutal-shadow-sm"
                                : "border-[#101010]/12 bg-[#FAFAF7] text-[#101010] hover:border-[#101010]/40"
                            }`}
                          >
                            {ind}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h3 className="font-display-sora text-xl sm:text-2xl font-bold">
                      Step 2 — Select Services
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {CONFIGURATOR_SERVICES.map((service) => {
                        const selected = selectedServices.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleItem(selectedServices, service.id, setSelectedServices)}
                            className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-left transition-all active:scale-[0.98] ${
                              selected
                                ? "border-[#101010] bg-[#101010] text-white"
                                : "border-[#101010]/12 bg-[#FAFAF7] text-[#101010] hover:border-[#101010]/45"
                            }`}
                          >
                            <div>
                              <p className="text-sm font-bold">{service.label}</p>
                              <p className={`text-[11px] ${selected ? "text-[#D5FF40]" : "text-[#101010]/55"}`}>
                                Adds {service.module}
                              </p>
                            </div>
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${
                                selected
                                  ? "border-[#D5FF40] bg-[#D5FF40] text-[#101010]"
                                  : "border-[#101010]/25 bg-white"
                              }`}
                            >
                              {selected && <Check className="h-4 w-4 stroke-[3]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h3 className="font-display-sora text-xl sm:text-2xl font-bold">
                      Step 3 — Select Business Goals
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {CONFIGURATOR_GOALS.map((goal) => {
                        const selected = selectedGoals.includes(goal);
                        return (
                          <button
                            key={goal}
                            type="button"
                            onClick={() => toggleItem(selectedGoals, goal, setSelectedGoals)}
                            className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2.5 text-sm font-bold transition-all active:scale-95 ${
                              selected
                                ? "border-[#101010] bg-[#2454FF] text-white"
                                : "border-[#101010]/15 bg-[#FAFAF7] text-[#101010] hover:border-[#101010]"
                            }`}
                          >
                            {selected && <Check className="h-4 w-4" />}
                            {goal}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <h3 className="font-display-sora text-xl sm:text-2xl font-bold">
                      Step 4 — Additional Features
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {CONFIGURATOR_FEATURES.map((feat) => {
                        const selected = selectedFeatures.includes(feat);
                        return (
                          <button
                            key={feat}
                            type="button"
                            onClick={() => toggleItem(selectedFeatures, feat, setSelectedFeatures)}
                            className={`flex items-center justify-between rounded-2xl border-2 px-4 py-3 text-sm font-bold transition-all active:scale-95 ${
                              selected
                                ? "border-[#101010] bg-[#FF268C] text-white"
                                : "border-[#101010]/12 bg-[#FAFAF7] text-[#101010] hover:border-[#101010]/45"
                            }`}
                          >
                            <span>{feat}</span>
                            {selected && <Check className="h-4 w-4" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-4">
                    <h3 className="font-display-sora text-xl sm:text-2xl font-bold">
                      Step 5 — Submit Requirements
                    </h3>

                    {submittedRef ? (
                      <div className="rounded-2xl border-2 border-[#00B894] bg-[#00B894]/10 p-6 text-center space-y-3">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#00B894] text-white">
                          <Check className="h-6 w-6" />
                        </div>
                        <h4 className="font-display-sora text-xl font-bold">
                          Business Plan Submitted!
                        </h4>
                        <p className="text-sm text-[#101010]/75">
                          Reference ID: <strong className="font-mono">{submittedRef}</strong>. Our team will review your selected modules and prepare a custom quotation.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedRef(null);
                            setStep(1);
                          }}
                          className="rounded-full bg-[#101010] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                        >
                          Configure Another Plan
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          required
                          placeholder="Business Name *"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          className="rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm outline-none focus:border-[#2454FF]"
                        />
                        <input
                          required
                          placeholder="Your Full Name *"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm outline-none focus:border-[#2454FF]"
                        />
                        <input
                          required
                          placeholder="Phone Number *"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm outline-none focus:border-[#2454FF]"
                        />
                        <input
                          required
                          type="email"
                          placeholder="Email Address *"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm outline-none focus:border-[#2454FF]"
                        />
                        <select
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm outline-none focus:border-[#2454FF]"
                        >
                          <option>ASAP (2–4 Weeks)</option>
                          <option>1–2 Months</option>
                          <option>2–4 Months</option>
                          <option>Flexible / Exploring</option>
                        </select>
                        <input
                          placeholder="Optional Budget Range"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm outline-none focus:border-[#2454FF]"
                        />
                        <textarea
                          rows={3}
                          placeholder="Describe your business goals or project requirements..."
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          className="sm:col-span-2 rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm outline-none focus:border-[#2454FF]"
                        />
                        {submitError && (
                          <p className="sm:col-span-2 text-xs font-semibold text-[#FF268C]">
                            {submitError}
                          </p>
                        )}
                        <button
                          type="submit"
                          disabled={submitting}
                          className="sm:col-span-2 rounded-full bg-[#101010] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#D5FF40] transition-colors hover:bg-[#2454FF] hover:text-white disabled:opacity-60"
                        >
                          {submitting ? "Submitting Plan..." : "Request Custom Quotation"}
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Step Navigation Footer */}
            <div className="mt-6 flex items-center justify-between border-t border-[#101010]/10 pt-4">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#101010]/20 px-4 py-2 text-xs font-bold uppercase tracking-wider disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              {step < 5 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(5, s + 1))}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#101010] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#2454FF]"
                >
                  Next Step
                  <ArrowRight className="h-3.5 w-3.5 text-[#D5FF40]" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlanModalOpen(true)}
                  className="text-xs font-bold underline underline-offset-4 text-[#2454FF]"
                >
                  Preview Summary
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Configurator Action Bar */}
      <div
        className={
          compact
            ? "relative mt-8 mx-auto max-w-4xl px-4"
            : "fixed bottom-3 left-3 right-3 z-30 mx-auto max-w-4xl"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-full border-2 border-[#101010] bg-white px-4 py-2.5 text-[#101010] shadow-[0_12px_35px_rgba(0,0,0,0.35)]">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#101010] text-[#D5FF40] text-xs font-black">
              {selectedServices.length}
            </span>
            <span className="hidden sm:inline">services selected</span>
            <span className="sm:hidden">selected</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlanModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#101010]/20 px-3.5 py-2 text-[11px] sm:text-xs font-bold hover:bg-[#FAFAF7]"
            >
              <Layers className="h-3.5 w-3.5" />
              View Plan
            </button>
            <button
              type="button"
              onClick={() => setStep(5)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D5FF40] px-4 py-2 text-[11px] sm:text-xs font-black uppercase tracking-wide text-[#101010] hover:bg-[#101010] hover:text-[#D5FF40] transition-colors"
            >
              Request Quote
            </button>
          </div>
        </div>
      </div>

      {/* View Business Plan Popup */}
      <AnimatePresence>
        {planModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPlanModalOpen(false)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, y: 18, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[28px] border-2 border-[#101010] bg-white p-6 text-[#101010] wb-brutal-shadow space-y-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display-sora text-xl font-bold">Your Business Plan</h3>
                <button
                  type="button"
                  onClick={() => setPlanModalOpen(false)}
                  aria-label="Close plan modal"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#101010]/15"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#101010]/50">Industry</span>
                  <p className="font-bold">{industry}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#101010]/50">Selected Services</span>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {activeServiceObjs.map((s) => (
                      <span key={s.id} className="rounded-full bg-[#101010] px-2.5 py-1 text-xs font-bold text-[#D5FF40]">
                        {s.label}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#101010]/50">Goals</span>
                  <p className="font-medium text-[#101010]/80">{selectedGoals.join(", ") || "None selected"}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#101010]/50">Additional Features</span>
                  <p className="font-medium text-[#101010]/80">{selectedFeatures.join(", ") || "None selected"}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPlanModalOpen(false);
                  setStep(5);
                }}
                className="w-full rounded-full bg-[#101010] py-3 text-xs font-bold uppercase tracking-wider text-[#D5FF40]"
              >
                Proceed to Request Custom Quotation
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
