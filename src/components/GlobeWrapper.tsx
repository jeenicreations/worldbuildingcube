"use client";

import dynamic from "next/dynamic";
import React from "react";

interface ModularOrbitNode {
  id: string;
  color: string;
  label: string;
}

const DynamicGlobe = dynamic(
  () => import("./InteractiveGlobe").then((m) => m.InteractiveGlobe),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[280px] sm:h-[380px] w-full items-center justify-center">
        <div className="relative h-48 w-48 sm:h-60 sm:w-60 rounded-full border-2 border-[#D5FF40]/60 flex items-center justify-center">
          <div className="h-32 w-32 sm:h-44 sm:w-44 rounded-full border border-white/25 animate-spin [animation-duration:18s]" />
          <span className="absolute text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
            3D Globe
          </span>
        </div>
      </div>
    ),
  }
);

export function GlobeWrapper(props: {
  activeModules?: ModularOrbitNode[];
  wireColor?: string;
  accentColor?: string;
  className?: string;
}) {
  return <DynamicGlobe {...props} />;
}
