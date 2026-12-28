import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  bgColor?: string;
  textColor?: string;
  accentColor?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  bgColor = "#FFFFFF",
  textColor = "#101010",
  accentColor = "#D5FF40",
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  const isLight = textColor === "#101010";
  return (
    <section
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-current/10"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl space-y-5">
          <span
            className="inline-flex items-center rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em]"
            style={{
              backgroundColor: isLight ? "#101010" : accentColor,
              color: isLight ? "#D5FF40" : "#101010",
            }}
          >
            {eyebrow}
          </span>
          <h1 className="font-display-archivo wb-clamp-hero uppercase">
            {title}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed opacity-80">
            {subtitle}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className="flex flex-wrap gap-3 pt-2">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: isLight ? "#101010" : "#FFFFFF",
                    color: isLight ? "#D5FF40" : "#101010",
                  }}
                >
                  {primaryCta.label}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border-2 px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider"
                  style={{
                    borderColor: isLight ? "rgba(16,16,16,0.25)" : "rgba(255,255,255,0.35)",
                  }}
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
