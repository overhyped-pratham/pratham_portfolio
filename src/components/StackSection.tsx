"use client";

import { motion } from "framer-motion";
import { STACK_LAYERS } from "@/data/portfolio";

export function StackSection() {
  const manifesto = [
    "NO FLUFF",
    "REAL SHIP",
    "APPLIED AI",
    "SYSTEMS FIRST",
    "BUILT TO LAST",
    "HONEST METRICS",
  ];
  const repeated = [...manifesto, ...manifesto];

  return (
    <section id="stack" className="relative bg-[#0d0e0d] text-[#ece8df]">
      <div className="ink-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Sticky left chapter header */}
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45 }}
            >
              <div className="mb-3 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
                <span className="bg-[var(--accent-bright)] px-2 py-0.5 font-bold text-[#0d0e0d]">
                  CH 03
                </span>
                <span className="text-[var(--accent-bright)]">THE STACK</span>
              </div>
              <h2 className="font-[var(--font-display)] text-5xl leading-[0.9] tracking-tight text-[#ece8df] uppercase sm:text-6xl">
                Architectural
                <span className="text-stroke-paper block">Layers</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9ca39c]">
                Scroll through the working inventory of tools explored across
                projects and coursework — organized as a live stacking deck from
                core languages up to GPU compute and deployment.
              </p>
              <div className="mt-6 hidden border-l-2 border-[var(--accent-bright)] pl-3 font-mono text-[11px] text-[#9ca39c] uppercase lg:block">
                Layers 00 → 05 · Scroll to stack
              </div>
            </motion.div>
          </div>

          {/* True sticky stacking layer cards */}
          <div className="space-y-6 pb-8 lg:col-span-8">
            {STACK_LAYERS.map((layer, idx) => (
              <motion.div
                key={layer.layer}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  top: `${96 + idx * 14}px`,
                  zIndex: idx + 1,
                }}
                className="lg:sticky border-2 border-white/20 bg-[#121412] p-6 shadow-[0_-12px_32px_rgba(0,0,0,0.55)] transition-colors hover:border-[var(--accent-bright)] sm:p-7"
              >
                <div className="mb-4 flex items-center justify-between border-b border-white/12 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="bg-[var(--accent-bright)] px-2.5 py-0.5 font-mono text-xs font-bold text-[#0d0e0d]">
                      {layer.layer}
                    </span>
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#9ca39c] uppercase">
                      {layer.subtitle}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#667068]">
                    {layer.skills.length} TOOLS
                  </span>
                </div>

                <h3 className="font-[var(--font-display)] text-3xl tracking-tight text-[#ece8df] uppercase sm:text-4xl">
                  {layer.title}
                </h3>

                <div className="mt-5 flex flex-wrap gap-2">
                  {layer.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-white/18 bg-[#0d0e0d] px-3 py-1.5 font-mono text-xs text-[#e2e7e2]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/10 pt-3 font-mono text-[11px] text-[#9ca39c]">
                  <span className="mr-2 font-bold text-[var(--accent-bright)] uppercase">
                    Used in:
                  </span>
                  <span>{layer.usedIn.join(" · ")}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Manifesto marquee strip */}
      <div className="relative overflow-hidden border-y-2 border-[var(--accent-bright)] bg-[#070807] py-5">
        <div className="animate-marquee items-center gap-10 font-[var(--font-display)] text-4xl tracking-wide text-[#ece8df] uppercase sm:text-5xl">
          {repeated.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="text-[var(--accent-bright)]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
