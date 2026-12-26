"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Building2 } from "lucide-react";
import { VENTURE } from "@/data/portfolio";

export function Ventures() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <section
      id="ventures"
      ref={sectionRef}
      className="relative overflow-hidden border-y-2 border-[#0d0e0d] bg-[var(--accent-bright)] py-24 text-[#0d0e0d] sm:py-28"
    >
      <div className="halftone-dots pointer-events-none absolute -bottom-8 -right-8 h-72 w-72 opacity-[0.14]" />

      {/* Giant scroll-drifting background watermark */}
      <motion.div
        style={{ x: watermarkX }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-[-10%] whitespace-nowrap font-[var(--font-display)] text-[clamp(6rem,18vw,16rem)] leading-none text-[#0d0e0d]/[0.07] uppercase select-none"
      >
        FRICTIONLESS // OVERHYPED
      </motion.div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#0d0e0d] pb-5">
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold tracking-[0.18em] uppercase">
            <span className="bg-[#0d0e0d] px-2.5 py-0.5 text-[#ece8df]">CH 06</span>
            <span>{VENTURE.label}</span>
          </div>
          <span className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase">
            Separate from individual technical projects
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <div className="mb-4 inline-flex items-center gap-2 border-2 border-[#0d0e0d] bg-[#0d0e0d] px-3 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#ece8df] uppercase">
              <Building2 className="h-3.5 w-3.5 text-[var(--accent-bright)]" />
              ENTREPRENEURSHIP
            </div>

            <h2 className="font-[var(--font-display)] text-5xl leading-[0.9] tracking-tight text-[#0d0e0d] uppercase sm:text-7xl lg:text-8xl">
              {VENTURE.name}
            </h2>

            <p className="mt-5 font-[var(--font-serif)] text-3xl italic leading-tight text-[#0d0e0d] sm:text-4xl">
              &ldquo;{VENTURE.positioningLine}&rdquo;
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#0d0e0d]/85">
              {VENTURE.description}
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <motion.a
              whileHover={{ x: 3, y: -3 }}
              whileTap={{ scale: 0.97 }}
              href={VENTURE.website}
              target="_blank"
              rel="noopener noreferrer"
              className="chamfer inline-flex items-center gap-3 bg-[#0d0e0d] px-7 py-4 font-mono text-xs font-bold tracking-[0.14em] text-[#ece8df] uppercase transition-colors hover:bg-[#1e221e]"
            >
              Visit Venture Site
              <ArrowUpRight className="h-4 w-4 text-[var(--accent-bright)]" />
            </motion.a>
            <p className="mt-3 font-mono text-xs font-semibold text-[#0d0e0d]/80">
              {VENTURE.websiteLabel}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
