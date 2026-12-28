"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS, PortfolioFilter } from "@/data/worldbuilding";
import { PortfolioMockup } from "./PortfolioMockup";

const FILTERS: PortfolioFilter[] = [
  "All",
  "Websites",
  "E-commerce",
  "Mobile Apps",
  "Software & CRM",
  "Marketing & SEO",
  "AI & Automation",
];

export function PortfolioBrowser() {
  const [active, setActive] = useState<PortfolioFilter>("All");

  const filtered = useMemo(() => {
    if (active === "All") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === active);
  }, [active]);

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 mb-8">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`shrink-0 rounded-full border-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                active === cat
                  ? "border-[#101010] bg-[#101010] text-[#D5FF40]"
                  : "border-[#101010]/15 bg-[#FAFAF7] text-[#101010] hover:border-[#101010]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="mb-6 text-xs font-medium text-[#101010]/55">
          All projects shown below are original <strong>Concept Projects</strong> created by WORLDBUILDING to demonstrate UI/UX and architecture capabilities. No fabricated client claims or testimonials are used.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.slug}`}
              className="group flex flex-col rounded-[26px] border-2 border-[#101010]/10 bg-[#FAFAF7] overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0px_#101010]"
            >
              <div className="h-[260px] p-2.5">
                <PortfolioMockup project={project} />
              </div>
              <div className="p-5 pt-2 flex flex-1 flex-col justify-between gap-3">
                <div>
                  <h3 className="font-display-sora text-lg font-bold text-[#101010] group-hover:text-[#2454FF] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#101010]/70 line-clamp-2">
                    {project.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#101010]/8 text-xs font-bold text-[#101010]">
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
