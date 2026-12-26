"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Cpu, Terminal } from "lucide-react";
import { MARQUEE_ITEMS, PROFILE } from "@/data/portfolio";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked parallax layers
  const firstNameX = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const lastNameX = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const slashX = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const slashRotate = useTransform(scrollYProgress, [0, 1], [-4, -1]);
  const hudY = useTransform(scrollYProgress, [0, 1], [0, 58]);
  const dotY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      id="opening"
      ref={sectionRef}
      className="paper-surface relative flex min-h-screen flex-col justify-between overflow-hidden pt-20"
    >
      {/* Parallax halftone clusters */}
      <motion.div
        style={{ y: dotY }}
        className="halftone-dots pointer-events-none absolute right-0 top-16 h-64 w-64 opacity-[0.13]"
      />
      <motion.div
        style={{ y: hudY }}
        className="halftone-dots pointer-events-none absolute bottom-24 left-0 h-52 w-40 opacity-[0.11]"
      />

      {/* Diagonal painted accent slash that sweeps across on scroll */}
      <motion.svg
        style={{ x: slashX, rotate: slashRotate }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.92 }}
        transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        viewBox="0 0 1200 320"
        className="pointer-events-none absolute left-[-6%] top-[24%] w-[116%] origin-left sm:top-[22%]"
      >
        <path
          d="M-40 210 C 260 120, 620 90, 1240 165 L 1220 235 C 680 155, 290 190, -20 278 Z"
          fill="var(--accent-bright)"
        />
      </motion.svg>

      {/* Main editorial spread */}
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 py-8 sm:px-8 lg:py-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#0d0e0d]/20 pb-3"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
            <span className="bg-[#0d0e0d] px-2 py-0.5 text-[#ece8df]">CH 01</span>
            <span className="text-[var(--accent)]">VOLUME 01</span>
            <span className="text-[#545954]">// {PROFILE.roleTag}</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#545954] uppercase">
            {PROFILE.location}
          </span>
        </motion.div>

        <div className="relative grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-[var(--font-display)] text-[clamp(4.2rem,13vw,11.2rem)] leading-[0.86] tracking-[-0.02em] uppercase select-none">
              <motion.span
                style={{ x: firstNameX }}
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[#0d0e0d]"
              >
                {PROFILE.firstName}
              </motion.span>
              <motion.span
                style={{ x: lastNameX }}
                initial={{ opacity: 0, y: 38 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="text-stroke-ink block"
              >
                {PROFILE.lastName}
              </motion.span>
            </h1>

            <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="md:col-span-7"
              >
                <p className="font-[var(--font-serif)] text-2xl leading-[1.15] text-[#0d0e0d] sm:text-4xl">
                  Building intelligent systems, exploring applied AI,{" "}
                  <span className="italic text-[var(--accent)]">
                    and turning ideas into products.
                  </span>
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <motion.a
                    whileHover={{ x: 3, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href="#work"
                    className="chamfer inline-flex items-center gap-2.5 bg-[#0d0e0d] px-6 py-3 font-mono text-xs font-bold tracking-[0.14em] text-[#ece8df] uppercase transition-colors hover:bg-[var(--accent-bright)] hover:text-[#0d0e0d]"
                  >
                    View the Work
                    <ArrowRight className="h-4 w-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ x: 2, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href="#contact"
                    className="inline-flex items-center gap-2 border-2 border-[#0d0e0d] bg-[#ece8df]/85 px-6 py-3 font-mono text-xs font-bold tracking-[0.14em] text-[#0d0e0d] uppercase transition-colors hover:bg-[#0d0e0d] hover:text-[#ece8df]"
                  >
                    Start a Conversation
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.36 }}
                className="border-t-2 border-[#0d0e0d] pt-3 font-mono text-[11px] md:col-span-5"
              >
                <div className="flex justify-between gap-4 border-b border-[#0d0e0d]/15 py-1.5">
                  <span className="font-bold text-[#545954]">NOW</span>
                  <span className="text-right text-[#0d0e0d]">
                    {PROFILE.semester} · {PROFILE.collegeShort}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#0d0e0d]/15 py-1.5">
                  <span className="font-bold text-[#545954]">STACK</span>
                  <span className="text-right text-[#0d0e0d]">
                    PyTorch · FastAPI · React
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 py-1.5">
                  <span className="font-bold text-[#545954]">CGPA</span>
                  <span className="inline-flex items-center gap-2 text-right font-semibold text-[#0d0e0d]">
                    <motion.span
                      animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                      className="h-2 w-2 rounded-full bg-[var(--accent-bright)]"
                    />
                    {PROFILE.cgpa} · Class of {PROFILE.graduationYear}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right HUD card with continuous subtle rotation & scroll parallax */}
          <motion.div
            style={{ y: hudY }}
            initial={{ opacity: 0, x: 26, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-4"
          >
            <div className="panel-shadow relative border-2 border-[#0d0e0d] bg-[#0d0e0d] p-5 text-[#ece8df]">
              <div className="ink-grid pointer-events-none absolute inset-0 opacity-60" />

              <div className="relative mb-4 flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[10px] tracking-[0.14em] uppercase">
                <span className="flex items-center gap-1.5 text-[var(--accent-bright)]">
                  <Terminal className="h-3.5 w-3.5" />
                  SYSTEM_INDEX.LOG
                </span>
                <span className="text-[#9ca39c]">UEC // 2029</span>
              </div>

              <div className="relative my-4 flex h-44 items-center justify-center overflow-hidden border border-white/15 bg-[#121412]">
                <svg viewBox="0 0 280 180" className="h-full w-full" aria-hidden="true">
                  <line x1="0" y1="138" x2="280" y2="138" stroke="rgba(236,232,223,0.22)" strokeWidth="1" />
                  <line x1="0" y1="150" x2="280" y2="150" stroke="rgba(236,232,223,0.12)" strokeWidth="1" />
                  <rect x="20" y="96" width="18" height="42" fill="#1d211d" />
                  <rect x="44" y="76" width="24" height="62" fill="#232823" />
                  <rect x="74" y="104" width="16" height="34" fill="#181c18" />
                  <rect x="190" y="88" width="22" height="50" fill="#232823" />
                  <rect x="218" y="68" width="26" height="70" fill="#1b1f1b" />
                  <rect x="250" y="100" width="16" height="38" fill="#181c18" />

                  <motion.g
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "140px 78px" }}
                  >
                    <circle
                      cx="140"
                      cy="78"
                      r="34"
                      fill="none"
                      stroke="var(--accent-bright)"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                    />
                  </motion.g>
                  <motion.g
                    animate={{ rotate: -360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "140px 78px" }}
                  >
                    <circle
                      cx="140"
                      cy="78"
                      r="20"
                      fill="none"
                      stroke="#ece8df"
                      strokeWidth="1.2"
                      strokeDasharray="10 6"
                    />
                  </motion.g>
                  <motion.circle
                    cx="140"
                    cy="78"
                    r="6"
                    fill="var(--accent-bright)"
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: "140px 78px" }}
                  />
                  <path d="M 48 76 L 106 78" stroke="rgba(236,232,223,0.35)" strokeWidth="1" />
                  <path d="M 174 78 L 222 68" stroke="rgba(236,232,223,0.35)" strokeWidth="1" />
                  <path d="M 140 112 L 140 156" stroke="var(--accent-bright)" strokeWidth="1.5" />
                  <circle cx="48" cy="76" r="2.5" fill="var(--accent-bright)" />
                  <circle cx="222" cy="68" r="2.5" fill="#ece8df" />
                </svg>
                <span className="absolute bottom-2 left-3 font-mono text-[10px] tracking-widest text-[#9ca39c] uppercase">
                  APPLIED AI · SYSTEMS
                </span>
                <Cpu className="absolute right-3 top-3 h-4 w-4 text-[var(--accent-bright)]" />
              </div>

              <div className="relative grid grid-cols-3 gap-2 font-mono">
                <div className="border border-white/15 bg-[#0d0e0d] p-2.5 text-center">
                  <div className="font-[var(--font-display)] text-2xl text-[var(--accent-bright)]">
                    03
                  </div>
                  <div className="text-[9px] tracking-widest text-[#9ca39c] uppercase">
                    Live Apps
                  </div>
                </div>
                <div className="border border-white/15 bg-[#0d0e0d] p-2.5 text-center">
                  <div className="font-[var(--font-display)] text-2xl text-[#ece8df]">
                    11
                  </div>
                  <div className="text-[9px] tracking-widest text-[#9ca39c] uppercase">
                    Projects
                  </div>
                </div>
                <div className="border border-white/15 bg-[#0d0e0d] p-2.5 text-center">
                  <div className="font-[var(--font-display)] text-2xl text-[#ece8df]">
                    11
                  </div>
                  <div className="text-[9px] tracking-widest text-[#9ca39c] uppercase">
                    Receipts
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tilted black bottom ticker marquee */}
      <div className="relative z-10 -mx-2 mt-8 -rotate-[1.2deg] border-y-2 border-[#0d0e0d] bg-[#0d0e0d] py-3 text-[#ece8df]">
        <div className="animate-marquee items-center gap-8 font-mono text-xs font-semibold tracking-[0.2em] uppercase">
          {repeated.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[var(--accent-bright)]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
