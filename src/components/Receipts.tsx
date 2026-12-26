"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/data/portfolio";

type FilterKind = "all" | "placement" | "award" | "finalist" | "organizing";

const FILTERS: { id: FilterKind; label: string }[] = [
  { id: "all", label: "All (11)" },
  { id: "placement", label: "Placements" },
  { id: "award", label: "Awards" },
  { id: "finalist", label: "National Finale" },
  { id: "organizing", label: "Organizing" },
];

export function Receipts() {
  const [filter, setFilter] = useState<FilterKind>("all");

  const items =
    filter === "all"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.kind === filter);

  return (
    <section
      id="achievements"
      className="paper-surface relative border-t-2 border-[#0d0e0d] py-24 sm:py-28"
    >
      <div className="halftone-dots pointer-events-none absolute right-0 top-12 h-52 w-52 opacity-[0.08]" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b-2 border-[#0d0e0d] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
              <span className="bg-[#0d0e0d] px-2 py-0.5 text-[#ece8df]">CH 05</span>
              <span className="text-[var(--accent)]">THE RECEIPTS</span>
            </div>
            <h2 className="font-[var(--font-display)] text-5xl leading-[0.92] tracking-tight text-[#0d0e0d] uppercase sm:text-7xl">
              Hackathons &amp; <span className="text-stroke-ink">Awards</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`border-2 border-[#0d0e0d] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.12em] uppercase transition-colors ${
                  filter === f.id
                    ? "bg-[#0d0e0d] text-[var(--accent-bright)]"
                    : "bg-[#f4f1ea] text-[#0d0e0d] hover:bg-[#0d0e0d] hover:text-[#ece8df]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => (
              <motion.div
                layout
                key={`${item.receiptNo}-${item.event}`}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{
                  duration: 0.32,
                  delay: (idx % 3) * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="receipt-edge relative flex flex-col justify-between border-2 border-[#0d0e0d] bg-[#f4f1ea] p-5 pb-6"
              >
                <div className="mb-3 flex items-center justify-between border-b border-dashed border-[#0d0e0d]/35 pb-2 font-mono text-[10px] font-bold tracking-[0.14em] text-[#545954] uppercase">
                  <span>{item.receiptNo}</span>
                  <span>{item.kind}</span>
                </div>

                <div>
                  <h3 className="font-[var(--font-display)] text-2xl leading-tight tracking-tight text-[#0d0e0d] uppercase">
                    {item.event}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs font-bold text-[#0d0e0d]">
                    {item.result}
                  </p>
                  {item.detail && (
                    <p className="mt-2 text-xs leading-relaxed text-[#545954]">
                      {item.detail}
                    </p>
                  )}
                </div>

                {/* Animated rubber-stamp slam */}
                <div className="mt-5 flex justify-end border-t border-dashed border-[#0d0e0d]/25 pt-3">
                  <motion.span
                    initial={{ scale: 1.9, opacity: 0, rotate: -18 }}
                    whileInView={{ scale: 1, opacity: 1, rotate: -6 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 20,
                      delay: 0.1 + (idx % 3) * 0.05,
                    }}
                    className="inline-block border-2 border-[var(--accent)] px-2.5 py-0.5 font-mono text-[10px] font-extrabold tracking-[0.16em] text-[var(--accent)] uppercase"
                  >
                    {item.stamp}
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-10 font-mono text-[11px] leading-relaxed text-[#545954]">
          Note: SAGE Best Social Award and SquidHack Best Social Impact Player
          are listed separately. IBM SkillUp 2026 represents reaching the
          national finale (not a top-three placement). UEC Internal SIH 2026 is
          an event organizing/coordinating milestone.
        </p>
      </div>
    </section>
  );
}
