"use client";

import React from "react";

export type WorldLogoVariant =
  | "primary"
  | "horizontal"
  | "icon"
  | "black"
  | "white"
  | "animated";

interface WorldLogoProps {
  variant?: WorldLogoVariant;
  className?: string;
  size?: number;
  showTagline?: boolean;
}

export function WorldLogo({
  variant = "horizontal",
  className = "",
  size = 36,
  showTagline = false,
}: WorldLogoProps) {
  const isLight = variant === "white";
  const isBlack = variant === "black";
  const isAnimated = variant === "animated";

  const bgFill = isLight ? "#FFFFFF" : isBlack ? "#101010" : "#101010";
  const strokeMain = isLight ? "#101010" : "#FFFFFF";
  const accent = isLight ? "#101010" : isBlack ? "#FFFFFF" : "#D5FF40";
  const textColor = isLight ? "text-white" : isBlack ? "text-[#101010]" : "text-[#101010]";
  const subTextColor = isLight ? "text-white/60" : "text-[#101010]/60";
  const nodeBlue = isLight || isBlack ? accent : "#2454FF";
  const nodePink = isLight || isBlack ? accent : "#FF268C";

  const iconSvg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={isAnimated ? "wb-logo-spin-group shrink-0" : "shrink-0"}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill={bgFill} />
      <circle
        cx="32"
        cy="32"
        r="21"
        stroke={strokeMain}
        strokeWidth="2.2"
        strokeOpacity={isLight ? 0.9 : 0.88}
      />
      <ellipse
        cx="32"
        cy="32"
        rx="9.5"
        ry="21"
        stroke={accent}
        strokeWidth="1.6"
        strokeOpacity="0.85"
        className={isAnimated ? "animate-[pulse_3s_ease-in-out_infinite]" : ""}
      />
      <path
        d="M11.5 32H52.5"
        stroke={strokeMain}
        strokeWidth="1.4"
        strokeOpacity="0.32"
      />
      <path
        d="M16 23L23.5 42L32 26.5L40.5 42L48 23"
        stroke={accent}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="23" r="2.2" fill={strokeMain} />
      <circle cx="32" cy="26.5" r="2.2" fill={strokeMain} />
      <circle cx="48" cy="23" r="2.2" fill={strokeMain} />
      <rect x="21" y="39.5" width="5" height="5" rx="1.2" fill={nodeBlue} />
      <rect x="38" y="39.5" width="5" height="5" rx="1.2" fill={nodePink} />
    </svg>
  );

  if (variant === "icon") {
    return (
      <span className={`inline-flex items-center ${className}`} aria-label="WORLDBUILDING">
        {iconSvg}
      </span>
    );
  }

  if (variant === "primary") {
    return (
      <span className={`inline-flex flex-col items-center gap-3 ${className}`}>
        {iconSvg}
        <span className="flex flex-col items-center">
          <span
            className={`font-display-archivo text-lg tracking-tight leading-none ${textColor}`}
          >
            WORLDBUILDING
          </span>
          {showTagline && (
            <span className={`mt-1 text-[10px] font-medium uppercase tracking-[0.2em] ${subTextColor}`}>
              One World. Every Business Solution.
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {iconSvg}
      <span className="flex flex-col">
        <span
          className={`font-display-archivo text-[15px] sm:text-base tracking-[-0.03em] leading-none ${textColor}`}
        >
          WORLDBUILDING
        </span>
        {showTagline && (
          <span className={`mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] ${subTextColor}`}>
            One World. Every Solution.
          </span>
        )}
      </span>
    </span>
  );
}
