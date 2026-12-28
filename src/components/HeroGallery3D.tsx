"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Pause, Play, X } from "lucide-react";
import { PORTFOLIO_PROJECTS, PortfolioProject } from "@/data/worldbuilding";
import { PortfolioMockup } from "./PortfolioMockup";

export function HeroGallery3D() {
  const [rotation, setRotation] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [radius, setRadius] = useState(520);
  const [cardSize, setCardSize] = useState({ w: 260, h: 320 });

  const dragStartX = useRef(0);
  const dragStartRot = useRef(0);
  const movedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const items = PORTFOLIO_PROJECTS.slice(0, 12);
  const count = items.length;
  const angleStep = 360 / count;

  useEffect(() => {
    const updateSizing = () => {
      const vw = window.innerWidth;
      if (vw < 420) {
        setCardSize({ w: 205, h: 265 });
        setRadius(310);
      } else if (vw < 640) {
        setCardSize({ w: 225, h: 285 });
        setRadius(360);
      } else if (vw < 1024) {
        setCardSize({ w: 248, h: 306 });
        setRadius(450);
      } else {
        setCardSize({ w: 274, h: 332 });
        setRadius(560);
      }
    };
    updateSizing();
    window.addEventListener("resize", updateSizing);
    return () => window.removeEventListener("resize", updateSizing);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const animate = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time;
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = time;

      if (!isPaused && !isDragging && !selectedProject) {
        setRotation((prev) => prev - dt * 11.5);
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = 0;
    };
  }, [isPaused, isDragging, selectedProject]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    movedRef.current = false;
    dragStartX.current = e.clientX;
    dragStartRot.current = rotation;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 6) movedRef.current = true;
    setRotation(dragStartRot.current + dx * 0.24);
  };

  const onPointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section className="relative bg-white pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden">
      {/* Centered Hero Headings */}
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#101010]/15 bg-[#FAFAF7] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#101010]"
        >
          <span className="h-2 w-2 rounded-full bg-[#00B894] animate-pulse" />
          One World. Every Business Solution.
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-display-archivo wb-clamp-hero text-[#101010] text-balance"
        >
          Everything Your
          <br />
          Business Needs.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="mt-4 text-sm sm:text-lg font-medium text-[#101010]/65 max-w-2xl mx-auto"
        >
          From software and websites to marketing and automation, we bring everything your business needs together.
        </motion.p>
      </div>

      {/* Curved Infinite 3D Perspective Gallery */}
      <div
        className="relative mt-8 sm:mt-12 wb-perspective-stage touch-pan-y select-none cursor-grab active:cursor-grabbing"
        style={{ height: cardSize.h + 56 }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => {
          setIsDragging(false);
          setIsPaused(false);
        }}
        onPointerEnter={() => setIsPaused(true)}
        aria-label="Interactive 3D Portfolio Gallery"
      >
        <div
          className="absolute inset-0 flex items-center justify-center wb-preserve-3d"
          style={{
            transform: `translateZ(-${radius * 0.55}px) rotateX(-4deg)`,
          }}
        >
          {items.map((project, index) => {
            const angle = (index * angleStep + rotation) % 360;
            const normalized = ((angle + 540) % 360) - 180; // -180..180
            const rad = (normalized * Math.PI) / 180;
            const x = Math.sin(rad) * radius;
            const z = Math.cos(rad) * radius - radius * 0.15;
            const scale = 0.72 + ((Math.cos(rad) + 1) / 2) * 0.36;
            const opacity = Math.cos(rad) < -0.58 ? 0.08 : 0.35 + ((Math.cos(rad) + 1) / 2) * 0.65;
            const yTilt = Math.sin(rad) * -10;
            const zIndex = Math.round(((Math.cos(rad) + 1) / 2) * 100);

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (!movedRef.current) {
                    setSelectedProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="absolute rounded-[24px] border-2 border-[#101010]/12 shadow-[0_24px_55px_-20px_rgba(16,16,16,0.38)] transition-shadow hover:shadow-[0_28px_65px_-16px_rgba(16,16,16,0.52)]"
                style={{
                  width: cardSize.w,
                  height: cardSize.h,
                  transform: `translate3d(${x.toFixed(1)}px, ${yTilt.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(normalized * 0.58).toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                  opacity,
                  zIndex,
                  willChange: "transform, opacity",
                }}
              >
                <PortfolioMockup project={project} />
              </div>
            );
          })}
        </div>

        {/* Soft edge fade masks so cards glide seamlessly */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-white to-transparent z-[120]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-white to-transparent z-[120]" />
      </div>

      {/* Interactive Controls + Primary CTAs */}
      <div className="mx-auto mt-6 max-w-4xl px-4 text-center sm:px-6 space-y-6">
        <div className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#101010]/55">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#101010]/15 bg-white px-3 py-1 text-[#101010] hover:bg-[#D5FF40] transition-colors"
            aria-label={isPaused ? "Resume 3D gallery rotation" : "Pause 3D gallery rotation"}
          >
            {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {isPaused ? "Resume" : "Auto-Orbit"}
          </button>
          <span>•</span>
          <span>Drag or swipe to explore</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/build-your-business"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#101010] px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#2454FF] active:scale-95"
          >
            Build My Business
            <ArrowUpRight className="h-4 w-4 text-[#D5FF40]" />
          </Link>
          <Link
            href="/portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#101010] bg-white px-7 py-3.5 text-sm font-bold text-[#101010] transition-all hover:bg-[#D5FF40] active:scale-95"
          >
            Explore Our Work
          </Link>
        </div>
      </div>

      {/* Animated Concept Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#101010]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[28px] border-2 border-[#101010] bg-white wb-brutal-shadow"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#101010]/15 bg-white text-[#101010] hover:bg-[#D5FF40]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 h-60 sm:h-auto p-3 bg-[#FAFAF7]">
                  <PortfolioMockup project={selectedProject} />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full bg-[#D5FF40] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#101010]">
                      {selectedProject.conceptBadge} • {selectedProject.industry}
                    </span>
                    <h3 className="mt-3 font-display-sora text-xl sm:text-2xl font-bold text-[#101010]">
                      {selectedProject.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#101010]/75">
                      {selectedProject.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#101010]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#101010]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Link
                      href={`/portfolio/${selectedProject.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#101010] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#2454FF]"
                    >
                      View Case Study
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#D5FF40]" />
                    </Link>
                    <Link
                      href="/build-your-business"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#101010]/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#101010] hover:bg-[#FAFAF7]"
                    >
                      Build Similar
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
