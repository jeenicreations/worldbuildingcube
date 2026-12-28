import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/worldbuilding";
import { PortfolioMockup } from "@/components/PortfolioMockup";
import { FinalCtaSection } from "@/components/HomeSections";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} (${project.conceptBadge})`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-[#FAFAF7] border-b border-[#101010]/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#101010]/65 hover:text-[#101010] mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block rounded-full bg-[#D5FF40] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#101010]">
                {project.conceptBadge} • {project.industry}
              </span>
              <h1 className="font-display-archivo text-3xl sm:text-5xl text-[#101010] leading-tight">
                {project.title}
              </h1>
              <p className="text-base leading-relaxed text-[#101010]/75">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-full border border-[#101010]/20 bg-white px-3 py-1 text-xs font-bold">
                    {s}
                  </span>
                ))}
              </div>
              <div className="pt-3">
                <Link
                  href="/build-your-business"
                  className="inline-flex items-center gap-2 rounded-full bg-[#101010] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#D5FF40]"
                >
                  Request Similar Solution
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 h-[320px] sm:h-[400px]">
              <PortfolioMockup project={project} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-[24px] border-2 border-[#101010]/10 bg-[#FAFAF7] p-6 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF268C]">
              Challenge
            </h2>
            <p className="text-sm leading-relaxed text-[#101010]/80">{project.challenge}</p>
          </div>
          <div className="rounded-[24px] border-2 border-[#101010]/10 bg-[#FAFAF7] p-6 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#2454FF]">
              Approach &amp; Solution
            </h2>
            <p className="text-sm leading-relaxed text-[#101010]/80">{project.solution}</p>
          </div>
          <div className="rounded-[24px] border-2 border-[#101010] bg-[#101010] p-6 text-white space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
              Deliverables
            </h2>
            <ul className="space-y-2">
              {project.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-2 text-sm text-white/90">
                  <Check className="h-4 w-4 text-[#D5FF40]" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
