"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { HIGHLIGHTED_REPOS } from "@/data/portfolio";

export function GitHubActivity() {
  const [chartFailed, setChartFailed] = useState(false);

  return (
    <section
      id="github"
      className="relative bg-[#0d0e0d] py-24 text-[#ece8df] sm:py-28"
    >
      <div className="ink-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
              <span className="bg-[var(--accent-bright)] px-2 py-0.5 font-bold text-[#0d0e0d]">
                CH 07
              </span>
              <span className="text-[var(--accent-bright)]">GITHUB ACTIVITY</span>
            </div>
            <h2 className="font-[var(--font-display)] text-5xl leading-[0.92] tracking-tight text-[#ece8df] uppercase sm:text-7xl">
              Code &amp; <span className="text-stroke-paper">Repos</span>
            </h2>
          </div>

          <a
            href="https://github.com/overhyped-pratham"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/25 px-4 py-2 font-mono text-xs font-bold tracking-[0.12em] text-[#ece8df] uppercase transition-colors hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)]"
          >
            <Github className="h-4 w-4" />
            github.com/overhyped-pratham
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Live Contribution Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
          className="mb-8 border border-white/15 bg-[#121412] p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-[#9ca39c] uppercase">
            <span>Contribution Graph · @overhyped-pratham</span>
            <span className="text-[var(--accent-bright)]">LIVE FEED</span>
          </div>

          {!chartFailed ? (
            <div className="overflow-x-auto pb-2">
              <img
                src="https://ghchart.rshah.org/76b900/overhyped-pratham"
                alt="GitHub contribution chart for overhyped-pratham"
                className="min-w-[680px] rounded bg-[#0d0e0d] p-3"
                onError={() => setChartFailed(true)}
              />
            </div>
          ) : (
            <div className="border border-dashed border-white/20 bg-[#0d0e0d] p-6 text-center font-mono text-xs text-[#9ca39c]">
              Live contribution chart unavailable offline. Visit{" "}
              <a
                href="https://github.com/overhyped-pratham"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-bright)] underline"
              >
                github.com/overhyped-pratham
              </a>{" "}
              directly to view recent commits.
            </div>
          )}
        </motion.div>

        {/* Verified Highlighted Repositories */}
        <div className="grid gap-5 md:grid-cols-2">
          {HIGHLIGHTED_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-white/18 bg-[#121412] p-6 transition-all hover:border-[var(--accent-bright)]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
                  <span className="text-[var(--accent-bright)]">{repo.tag}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#9ca39c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-bright)]" />
                </div>
                <h3 className="font-[var(--font-display)] text-2xl tracking-tight text-[#ece8df] uppercase sm:text-3xl">
                  {repo.label}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#9ca39c]">
                  {repo.name}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#cfd5cf]">
                  {repo.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
