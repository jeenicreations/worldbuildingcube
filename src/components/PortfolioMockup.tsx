"use client";

import React from "react";
import { PortfolioProject } from "@/data/worldbuilding";

interface PortfolioMockupProps {
  project: PortfolioProject;
  compact?: boolean;
}

export function PortfolioMockup({ project, compact = false }: PortfolioMockupProps) {
  const isLight = project.textColor === "#101010";
  const subtleBg = isLight ? "bg-[#101010]/8" : "bg-white/12";
  const subtleBorder = isLight ? "border-[#101010]/15" : "border-white/20";

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] p-4 sm:p-5 select-none"
      style={{
        backgroundColor: project.bgColor,
        color: project.textColor,
      }}
    >
      {/* Subtle geometric accent ring */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20"
        style={{ backgroundColor: project.accentColor }}
      />

      {/* Top row: Category + Concept Badge */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${subtleBorder} ${subtleBg}`}
        >
          {project.category}
        </span>
        <span className="text-[9px] font-semibold uppercase tracking-widest opacity-70">
          {project.conceptBadge}
        </span>
      </div>

      {/* Bespoke mini UI mockup in the middle */}
      <div className="relative z-10 my-3 flex-1 flex items-center justify-center">
        {project.mockupType === "mobile" ? (
          <div
            className={`w-[116px] sm:w-[132px] h-[154px] sm:h-[172px] rounded-[22px] border-2 p-2.5 flex flex-col justify-between ${subtleBorder} bg-black/25 backdrop-blur-sm`}
          >
            <div className="mx-auto h-1.5 w-10 rounded-full bg-white/40" />
            <div className="space-y-1.5 my-2">
              <div className="h-2.5 w-3/4 rounded-full" style={{ backgroundColor: project.accentColor }} />
              <div className="h-10 w-full rounded-xl bg-white/15 p-2 flex items-end justify-between">
                <span className="h-3 w-3 rounded-full bg-white/60" />
                <span className="h-2 w-10 rounded-full bg-white/50" />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-8 rounded-lg bg-white/15" />
                <div className="h-8 rounded-lg bg-white/15" />
              </div>
            </div>
            <div
              className="h-6 w-full rounded-full flex items-center justify-center text-[8px] font-bold uppercase text-[#101010]"
              style={{ backgroundColor: project.accentColor }}
            >
              Book Now
            </div>
          </div>
        ) : project.mockupType === "software" ||
          project.mockupType === "crm" ||
          project.mockupType === "attendance" ||
          project.mockupType === "marketing" ? (
          <div
            className={`w-full rounded-2xl border p-3 ${subtleBorder} ${
              isLight ? "bg-white/75" : "bg-black/25"
            }`}
          >
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-[#FF268C]" />
                <span className="h-2 w-2 rounded-full bg-[#D5FF40]" />
                <span className="h-2 w-2 rounded-full bg-[#00B894]" />
              </div>
              <span className="text-[9px] font-mono opacity-60">live.panel</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 mb-2.5">
              {[0.65, 0.92, 0.54].map((v, i) => (
                <div
                  key={i}
                  className={`rounded-lg p-1.5 ${isLight ? "bg-[#101010]/6" : "bg-white/10"}`}
                >
                  <div className="h-1.5 w-8 rounded-full opacity-40 bg-current mb-1.5" />
                  <div
                    className="h-3 rounded-sm"
                    style={{
                      width: `${Math.round(v * 100)}%`,
                      backgroundColor: i === 1 ? project.accentColor : "currentColor",
                      opacity: i === 1 ? 1 : 0.45,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="flex items-end gap-1.5 h-12 px-1">
              {[35, 58, 42, 76, 62, 92, 70, 84].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i === 5 || i === 7 ? project.accentColor : "currentColor",
                    opacity: i === 5 || i === 7 ? 1 : 0.28,
                  }}
                />
              ))}
            </div>
          </div>
        ) : project.mockupType === "ai" ? (
          <div className={`w-full rounded-2xl border p-3.5 space-y-2.5 ${subtleBorder} bg-black/20`}>
            <div className="flex items-center gap-2">
              <span
                className="h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold text-[#101010]"
                style={{ backgroundColor: project.accentColor }}
              >
                AI
              </span>
              <div className="h-2 w-24 rounded-full bg-white/60" />
            </div>
            <div className="rounded-xl bg-white/12 p-2.5 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/50" />
              <div className="h-1.5 w-4/5 rounded-full bg-white/35" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Summarize", "Automate", "Route Lead"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/25 px-2 py-0.5 text-[9px] font-semibold"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        ) : (
          /* Website / E-commerce / Real estate / Restaurant / Fashion / Jewellery / Corporate browser frame */
          <div
            className={`w-full rounded-2xl border overflow-hidden ${subtleBorder} ${
              isLight ? "bg-white/80" : "bg-black/20"
            }`}
          >
            <div
              className={`flex items-center justify-between px-3 py-1.5 border-b ${subtleBorder}`}
            >
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-40" />
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-40" />
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-40" />
              </div>
              <span className="text-[8px] font-mono opacity-55 uppercase">
                {project.industry}
              </span>
            </div>
            <div className="p-3 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 flex-1">
                  <div className="h-2.5 w-3/4 rounded-full bg-current opacity-85" />
                  <div className="h-2 w-1/2 rounded-full bg-current opacity-40" />
                </div>
                <div
                  className="h-8 w-8 rounded-lg shrink-0"
                  style={{ backgroundColor: project.accentColor }}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div
                  className={`h-14 rounded-xl p-2 flex flex-col justify-end ${
                    isLight ? "bg-[#101010]/8" : "bg-white/12"
                  }`}
                >
                  <div className="h-1.5 w-10 rounded-full bg-current opacity-60" />
                </div>
                <div
                  className="h-14 rounded-xl p-2 flex flex-col justify-end"
                  style={{
                    backgroundColor: project.accentColor,
                    color: "#101010",
                  }}
                >
                  <div className="h-1.5 w-10 rounded-full bg-current opacity-70" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom text */}
      <div className="relative z-10 space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-65">
          {project.heroMetricLabel}
        </p>
        <h3
          className={`font-display-sora font-bold leading-tight tracking-tight ${
            compact ? "text-sm line-clamp-1" : "text-base sm:text-lg line-clamp-2"
          }`}
        >
          {project.title.split("—")[0].trim()}
        </h3>
      </div>
    </div>
  );
}
