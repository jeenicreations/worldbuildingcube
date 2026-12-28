"use client";

import React, { useState } from "react";
import { Check, MessageCircle, Send } from "lucide-react";
import { BRAND, CONFIGURATOR_SERVICES } from "@/data/worldbuilding";

export function ContactInquiryForm() {
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(["Website Development"]);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("1–2 Months");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          fullName,
          businessName,
          phone,
          email,
          services: selectedServices,
          budget: budget || undefined,
          timeline,
          description,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to submit inquiry.");
      setSuccessId(data.id || "WB-INQ");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = BRAND.whatsappNumber
    ? `https://wa.me/${BRAND.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
        `Hello WORLDBUILDING, I'm ${fullName || "interested"} in ${selectedServices.join(", ")}.`
      )}`
    : null;

  if (successId) {
    return (
      <div className="rounded-[28px] border-2 border-[#00B894] bg-white p-8 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#00B894] text-white">
          <Check className="h-7 w-7" />
        </div>
        <h3 className="font-display-sora text-2xl font-bold text-[#101010]">
          Inquiry Received
        </h3>
        <p className="text-sm text-[#101010]/70">
          Reference ID: <span className="font-mono font-bold">{successId}</span>. Our team will respond with tailored next steps.
        </p>
        <button
          type="button"
          onClick={() => {
            setSuccessId(null);
            setDescription("");
          }}
          className="rounded-full bg-[#101010] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] border-2 border-[#101010]/10 bg-white p-6 sm:p-8 space-y-5 wb-brutal-shadow"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="space-y-1.5 text-xs font-bold uppercase tracking-wider text-[#101010]/70">
          Your Name *
          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#101010] outline-none focus:border-[#2454FF]"
          />
        </label>
        <label className="space-y-1.5 text-xs font-bold uppercase tracking-wider text-[#101010]/70">
          Business Name *
          <input
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Company or brand name"
            className="w-full rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#101010] outline-none focus:border-[#2454FF]"
          />
        </label>
        <label className="space-y-1.5 text-xs font-bold uppercase tracking-wider text-[#101010]/70">
          Phone Number *
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Include country code"
            className="w-full rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#101010] outline-none focus:border-[#2454FF]"
          />
        </label>
        <label className="space-y-1.5 text-xs font-bold uppercase tracking-wider text-[#101010]/70">
          Email Address *
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#101010] outline-none focus:border-[#2454FF]"
          />
        </label>
      </div>

      <div className="space-y-2">
        <span className="block text-xs font-bold uppercase tracking-wider text-[#101010]/70">
          Required Services
        </span>
        <div className="flex flex-wrap gap-2">
          {CONFIGURATOR_SERVICES.map((s) => {
            const active = selectedServices.includes(s.label);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleService(s.label)}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? "border-[#101010] bg-[#101010] text-[#D5FF40]"
                    : "border-[#101010]/20 bg-[#FAFAF7] text-[#101010] hover:border-[#101010]"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="space-y-1.5 text-xs font-bold uppercase tracking-wider text-[#101010]/70">
          Expected Timeline
          <select
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#101010] outline-none focus:border-[#2454FF]"
          >
            <option>ASAP (2–4 Weeks)</option>
            <option>1–2 Months</option>
            <option>2–4 Months</option>
            <option>Ongoing Partnership</option>
          </select>
        </label>
        <label className="space-y-1.5 text-xs font-bold uppercase tracking-wider text-[#101010]/70">
          Budget Range (Optional)
          <input
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="Optional estimate"
            className="w-full rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#101010] outline-none focus:border-[#2454FF]"
          />
        </label>
      </div>

      <label className="block space-y-1.5 text-xs font-bold uppercase tracking-wider text-[#101010]/70">
        Project Description *
        <textarea
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about your goals, current challenges, and desired outcomes..."
          className="w-full rounded-xl border border-[#101010]/20 bg-[#FAFAF7] px-4 py-3 text-sm font-normal normal-case tracking-normal text-[#101010] outline-none focus:border-[#2454FF]"
        />
      </label>

      {error && <p className="text-xs font-semibold text-[#FF268C]">{error}</p>}

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#101010] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#D5FF40] hover:bg-[#2454FF] hover:text-white transition-colors disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? "Sending..." : "Submit Project Inquiry"}
        </button>
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00B894] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        )}
      </div>
    </form>
  );
}
