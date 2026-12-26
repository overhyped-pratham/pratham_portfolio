"use client";

import { useState, useEffect, ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { CHAPTERS, PROFILE, THEMES } from "@/data/portfolio";

interface VolumeShellProps {
  children: ReactNode;
}

export function VolumeShell({ children }: VolumeShellProps) {
  const [theme, setTheme] = useState<string>("nvidia");
  const [motionOn, setMotionOn] = useState<boolean>(true);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Quick editorial preloader ("INKING PAGE 01")
  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLoading(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <MotionConfig reducedMotion={motionOn ? "never" : "always"}>
      <div className={motionOn ? "" : "motion-paused"}>
        {/* Volume 01 Preloader Curtain */}
        <AnimatePresence>
          {loading && motionOn && (
            <motion.div
              key="preloader"
              initial={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#0d0e0d] p-6 text-[#ece8df] sm:p-10"
            >
              <div className="ink-grid pointer-events-none absolute inset-0 opacity-40" />

              <div className="relative flex items-center justify-between font-mono text-xs tracking-[0.2em] uppercase">
                <span className="text-[var(--accent-bright)]">
                  VOLUME 01 // PRATHAM SHALIYA
                </span>
                <span className="text-[#9ca39c]">UEC // 2029</span>
              </div>

              <div className="relative">
                <div className="mb-3 font-mono text-[11px] tracking-[0.22em] text-[#9ca39c] uppercase">
                  INKING PAGE 01 — APPLIED AI &amp; SYSTEMS
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div className="font-[var(--font-display)] text-[clamp(3.2rem,11vw,8.5rem)] leading-[0.85] tracking-tight uppercase">
                    <span className="text-[#ece8df]">VOL.</span>
                    <span className="text-[var(--accent-bright)]">01</span>
                  </div>
                  <div className="font-[var(--font-display)] text-[clamp(3rem,9vw,7rem)] leading-none tabular-nums text-[#ece8df]">
                    {String(progress).padStart(3, "0")}
                  </div>
                </div>
                <div className="mt-6 h-[3px] w-full bg-white/15">
                  <motion.div
                    className="h-full bg-[var(--accent-bright)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Rail */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-[var(--accent-bright)]"
        />

        {/* Adaptive fixed header */}
        <header
          className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
            scrolled
              ? "border-b-2 border-[#0d0e0d] bg-[#ece8df]/95 backdrop-blur-md"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-8">
            <a
              href="#opening"
              className="group flex items-center gap-3 text-[#0d0e0d]"
            >
              <span className="chamfer-sm flex h-9 w-9 items-center justify-center bg-[#0d0e0d] font-[var(--font-display)] text-base tracking-wide text-[#ece8df] transition-colors group-hover:bg-[var(--accent-bright)] group-hover:text-[#0d0e0d]">
                {PROFILE.monogram}
              </span>
              <span className="hidden font-mono text-[11px] font-semibold tracking-[0.14em] uppercase sm:inline">
                overhyped-pratham
              </span>
            </a>

            {!scrolled && (
              <nav className="hidden items-center gap-5 lg:flex">
                {[
                  { num: "02", label: "WORK", href: "#work" },
                  { num: "03", label: "STACK", href: "#stack" },
                  { num: "04", label: "ABOUT", href: "#about" },
                  { num: "05", label: "RECEIPTS", href: "#achievements" },
                  { num: "08", label: "CONTACT", href: "#contact" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="group font-mono text-[11px] font-medium tracking-[0.12em] text-[#0d0e0d] transition-colors hover:text-[var(--accent)]"
                  >
                    <span className="mr-1 text-[#545954] group-hover:text-[var(--accent)]">
                      {item.num}
                    </span>
                    {item.label}
                  </a>
                ))}
              </nav>
            )}

            <div className="flex items-center gap-3 sm:gap-4">
              <div
                className="hidden items-center gap-1.5 rounded-full border border-[#0d0e0d]/25 bg-[#ece8df]/85 px-2.5 py-1.5 sm:flex"
                aria-label="Accent color theme"
              >
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    title={t.label}
                    aria-label={`Switch theme to ${t.label}`}
                    onClick={() => setTheme(t.id)}
                    className={`h-3 w-3 rounded-full transition-transform ${
                      theme === t.id
                        ? "scale-125 ring-2 ring-[#0d0e0d] ring-offset-1 ring-offset-[#ece8df]"
                        : "opacity-65 hover:scale-110 hover:opacity-100"
                    }`}
                    style={{ backgroundColor: t.color }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setMotionOn((v) => !v)}
                className="hidden border border-[#0d0e0d]/30 bg-[#ece8df]/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#0d0e0d] uppercase transition-colors hover:border-[#0d0e0d] hover:bg-[#0d0e0d] hover:text-[#ece8df] md:inline-flex"
              >
                MOTION {motionOn ? "ON" : "OFF"}
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="inline-flex items-center gap-2 border-2 border-[#0d0e0d] bg-[#ece8df] px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0d0e0d] uppercase transition-colors hover:bg-[#0d0e0d] hover:text-[#ece8df]"
              >
                <Menu className="h-3.5 w-3.5" />
                <span>MENU</span>
              </button>
            </div>
          </div>
        </header>

        {/* Animated Full-Screen Volume 01 Contents Overlay */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="contents-menu"
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[100] flex flex-col bg-[#0d0e0d] text-[#ece8df]"
            >
              <div className="ink-grid pointer-events-none absolute inset-0 opacity-45" />

              <div className="relative flex h-16 items-center justify-between border-b border-white/15 px-5 sm:px-8">
                <span className="font-mono text-xs tracking-[0.18em] text-[var(--accent-bright)] uppercase">
                  VOLUME 01 — CONTENTS
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 border border-white/25 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#ece8df] uppercase transition-colors hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)]"
                >
                  <X className="h-3.5 w-3.5" />
                  CLOSE
                </button>
              </div>

              <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center overflow-y-auto px-6 py-10">
                <div className="grid gap-3 sm:grid-cols-2">
                  {CHAPTERS.map((ch, idx) => (
                    <motion.a
                      key={ch.num}
                      href={ch.href}
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.08 + idx * 0.035 }}
                      className="group flex items-baseline justify-between border-b border-white/12 py-3.5 transition-colors hover:border-[var(--accent-bright)]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[var(--accent-bright)]">
                          {ch.num}
                        </span>
                        <span className="font-[var(--font-display)] text-4xl tracking-tight text-[#ece8df] transition-transform duration-200 group-hover:translate-x-2 sm:text-5xl">
                          {ch.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-right">
                        <span className="hidden font-mono text-[11px] text-[#9ca39c] sm:inline">
                          {ch.note}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#9ca39c] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-bright)]" />
                      </div>
                    </motion.a>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#9ca39c] uppercase">
                      Accent
                    </span>
                    {THEMES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        aria-label={`Switch theme to ${t.label}`}
                        onClick={() => setTheme(t.id)}
                        className={`h-4 w-4 rounded-full transition-transform hover:scale-110 ${
                          theme === t.id
                            ? "ring-2 ring-white ring-offset-2 ring-offset-[#0d0e0d]"
                            : "opacity-65"
                        }`}
                        style={{ backgroundColor: t.color }}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setMotionOn((v) => !v)}
                    className="border border-white/25 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)]"
                  >
                    MOTION {motionOn ? "ON" : "OFF"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {children}
      </div>
    </MotionConfig>
  );
}
