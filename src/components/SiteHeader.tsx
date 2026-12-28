"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WorldLogo } from "./WorldLogo";
import { DESKTOP_NAV_LINKS } from "@/data/worldbuilding";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const overlayLinks = [
    { label: "Home", href: "/", color: "#D5FF40" },
    { label: "Build Business", href: "/build-your-business", color: "#2454FF" },
    { label: "Services", href: "/services", color: "#FF268C" },
    { label: "Portfolio", href: "/portfolio", color: "#FF641F" },
    { label: "Industries", href: "/industries", color: "#00B894" },
    { label: "About", href: "/about", color: "#FFFFFF" },
    { label: "Contact", href: "/contact", color: "#D5FF40" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/92 backdrop-blur-md border-b border-[#101010]/10 py-2.5"
            : "bg-transparent py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Original Logo */}
          <Link href="/" className="z-50 inline-flex items-center" aria-label="WORLDBUILDING Home">
            <WorldLogo variant="horizontal" size={34} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-[#101010]/12 bg-white/85 px-2 py-1.5 backdrop-blur-md shadow-sm">
            {DESKTOP_NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? "bg-[#101010] text-white"
                      : "text-[#101010]/75 hover:bg-[#101010]/6 hover:text-[#101010]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Mobile & Desktop */}
          <div className="flex items-center gap-2 sm:gap-3 z-50">
            <Link
              href="/build-your-business"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#101010] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <span className="hidden lg:inline">Start a Project</span>
              <span className="lg:hidden">Get Started</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#D5FF40]" />
            </Link>
            {/* Mobile compact rounded black Get Started button */}
            <Link
              href="/build-your-business"
              className="sm:hidden inline-flex items-center rounded-full bg-[#101010] px-3.5 py-2 text-[11px] font-bold uppercase tracking-wide text-white active:scale-95"
            >
              Get Started
            </Link>

            {/* Circular Animated Hamburger Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-[#101010] bg-white text-[#101010] transition-colors hover:bg-[#D5FF40] active:scale-95"
            >
              <span className="sr-only">Toggle Menu</span>
              <span
                className={`absolute h-[2px] w-4 bg-[#101010] transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-0" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute h-[2px] w-4 bg-[#101010] transition-all duration-300 ${
                  menuOpen ? "opacity-0 scale-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute h-[2px] w-4 bg-[#101010] transition-all duration-300 ${
                  menuOpen ? "-rotate-45 translate-y-0" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 4%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#101010] text-white px-6 pt-24 pb-8 overflow-y-auto"
          >
            <div className="mx-auto w-full max-w-[1440px]">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D5FF40]">
                One World. Every Business Solution.
              </p>
              <nav className="flex flex-col gap-1 sm:gap-2">
                {overlayLinks.map((item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{
                      delay: 0.05 + idx * 0.045,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between border-b border-white/10 py-3 sm:py-4"
                    >
                      <span
                        className="font-display-archivo uppercase transition-transform duration-300 group-hover:translate-x-3"
                        style={{
                          fontSize: "clamp(1.85rem, 6.8vw, 4.4rem)",
                          lineHeight: 0.96,
                          color: pathname === item.href ? item.color : "#FFFFFF",
                        }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-[#D5FF40] group-hover:bg-[#D5FF40] group-hover:text-[#101010]"
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </div>

            <div className="mx-auto mt-8 flex w-full max-w-[1440px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-3 text-xs text-white/60">
                <Link href="/privacy-policy" onClick={() => setMenuOpen(false)} className="hover:text-white">
                  Privacy Policy
                </Link>
                <Link href="/terms" onClick={() => setMenuOpen(false)} className="hover:text-white">
                  Terms &amp; Conditions
                </Link>
                <Link href="/admin" onClick={() => setMenuOpen(false)} className="hover:text-[#D5FF40]">
                  Admin Portal
                </Link>
              </div>
              <p className="text-xs font-medium text-white/45">
                We Don&apos;t Just Build Websites. We Build Businesses.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
