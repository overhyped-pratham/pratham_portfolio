"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Info,
  BookOpen,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  type ProjectItem,
} from "@/data/portfolio";

function ProjectArtwork({ project }: { project: ProjectItem }) {
  return (
    <div className="relative flex h-44 flex-col justify-between overflow-hidden border-b-2 border-[#0d0e0d] bg-[#121412] p-4 text-[#ece8df] sm:h-48">
      <div className="ink-grid pointer-events-none absolute inset-0 opacity-55" />
      <div className="halftone-dots-light pointer-events-none absolute bottom-0 right-0 h-28 w-28 opacity-25" />

      <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
        <span className="text-[var(--accent-bright)]">{project.category}</span>
        <span className="border border-white/20 px-2 py-0.5 text-[#ece8df]">
          {project.status}
        </span>
      </div>

      <div className="relative my-auto">
        <p className="text-stroke-paper font-[var(--font-display)] text-4xl leading-none tracking-tight uppercase opacity-75 transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
          {project.verb}
        </p>
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="border border-white/15 bg-[#0d0e0d]/85 px-2 py-1 font-mono"
              >
                <span className="block text-[9px] tracking-wider text-[#9ca39c] uppercase">
                  {m.label}
                </span>
                <span className="text-xs font-bold text-[var(--accent-bright)]">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] text-[#9ca39c]">
        <span>ISSUE {project.issue}</span>
        <span className="text-[#ece8df]/70">VOL. 01</span>
      </div>
    </div>
  );
}

export function SelectedWork() {
  const [selectedShelf, setSelectedShelf] = useState<string>(MORE_PROJECTS[0].id);
  const activeBook =
    MORE_PROJECTS.find((p) => p.id === selectedShelf) ?? MORE_PROJECTS[0];

  const spanClasses = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
    "lg:col-span-7",
    "lg:col-span-5",
  ];

  return (
    <section id="work" className="paper-surface relative py-24 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-4 border-b-2 border-[#0d0e0d] pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-2 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
              <span className="bg-[#0d0e0d] px-2 py-0.5 text-[#ece8df]">CH 02</span>
              <span className="text-[var(--accent)]">SELECTED WORK</span>
            </div>
            <h2 className="font-[var(--font-display)] text-5xl leading-[0.92] tracking-tight text-[#0d0e0d] uppercase sm:text-7xl">
              Featured <span className="text-stroke-ink">Panels</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#545954]">
            Live deployments, ML experiments, and system concepts. Unverified
            features and pending metrics are clearly marked instead of overstated.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.48,
                delay: (idx % 2) * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className={`panel-shadow group flex flex-col border-2 border-[#0d0e0d] bg-[#f4f1ea] ${spanClasses[idx]}`}
            >
              <div className="flex items-center justify-between border-b-2 border-[#0d0e0d] bg-[#0d0e0d] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.16em] text-[#ece8df] uppercase">
                <div className="flex items-center gap-3">
                  <span className="text-[var(--accent-bright)]">{project.issue}</span>
                  <span>{project.verb}</span>
                </div>
                {project.accentLabel && (
                  <span className="bg-[var(--accent-bright)] px-2 py-0.5 text-[10px] font-bold text-[#0d0e0d]">
                    {project.accentLabel}
                  </span>
                )}
              </div>

              <ProjectArtwork project={project} />

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-[var(--font-display)] text-3xl tracking-tight text-[#0d0e0d] uppercase sm:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#2c302c]">
                    {project.summary}
                  </p>

                  {project.note && (
                    <div className="mt-3 flex items-start gap-2 border-l-2 border-[var(--accent-bright)] bg-[#ece8df] px-3 py-2 font-mono text-[11px] text-[#545954]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      <span>{project.note}</span>
                    </div>
                  )}
                </div>

                <div className="mt-5">
                  {project.stack && project.stack.length > 0 && (
                    <div className="mb-4 flex flex-wrap gap-1.5 border-t border-[#0d0e0d]/15 pt-4">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#0d0e0d]/25 bg-[#ece8df] px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#0d0e0d] uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chamfer-sm inline-flex items-center gap-1.5 bg-[#0d0e0d] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.12em] text-[#ece8df] uppercase transition-colors hover:bg-[var(--accent-bright)] hover:text-[#0d0e0d]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border-2 border-[#0d0e0d] bg-transparent px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-[#0d0e0d] uppercase transition-colors hover:bg-[#0d0e0d] hover:text-[#ece8df]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Repository
                      </a>
                    )}
                    {!project.liveUrl && !project.githubUrl && (
                      <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#545954] uppercase">
                        LINK PENDING CONFIRMATION
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Interactive 3D Book-Spine Shelf */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mt-20 border-2 border-[#0d0e0d] bg-[#f4f1ea] p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#0d0e0d]/20 pb-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] text-[var(--accent)] uppercase">
                <BookOpen className="h-3.5 w-3.5" />
                ALSO ON THE SHELF
              </div>
              <h3 className="mt-1 font-[var(--font-display)] text-3xl text-[#0d0e0d] uppercase sm:text-4xl">
                More Projects &amp; Experiments
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#545954] uppercase">
              Select a spine to inspect
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="flex items-end gap-2.5 overflow-x-auto pb-2 lg:col-span-6">
              {MORE_PROJECTS.map((book, idx) => {
                const isSelected = book.id === activeBook.id;
                const heights = ["h-56", "h-48", "h-60", "h-44", "h-52"];
                return (
                  <motion.button
                    key={book.id}
                    type="button"
                    onClick={() => setSelectedShelf(book.id)}
                    animate={{
                      y: isSelected ? -10 : 0,
                      rotate: isSelected ? -1.5 : 0,
                    }}
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    className={`group relative flex w-16 shrink-0 flex-col items-center justify-between border-2 border-[#0d0e0d] py-3 sm:w-20 ${
                      heights[idx % heights.length]
                    } ${
                      isSelected
                        ? "bg-[var(--accent-bright)] text-[#0d0e0d] shadow-[5px_5px_0px_#0d0e0d]"
                        : "bg-[#0d0e0d] text-[#ece8df]"
                    }`}
                  >
                    <span className="font-mono text-[10px] font-bold tracking-widest">
                      {book.issue}
                    </span>
                    <span
                      className="font-[var(--font-display)] text-base tracking-wider uppercase sm:text-lg"
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                      }}
                    >
                      {book.name}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected ? "bg-[#0d0e0d]" : "bg-[var(--accent-bright)]"
                      }`}
                    />
                  </motion.button>
                );
              })}
            </div>

            <div className="min-h-[210px] border-2 border-[#0d0e0d] bg-[#ece8df] p-5 lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBook.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase">
                    <span className="bg-[#0d0e0d] px-2 py-0.5 text-[var(--accent-bright)]">
                      {activeBook.issue} // {activeBook.status}
                    </span>
                    <span className="text-[#545954]">{activeBook.category}</span>
                  </div>
                  <h4 className="mt-3 font-[var(--font-display)] text-3xl text-[#0d0e0d] uppercase">
                    {activeBook.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#2c302c]">
                    {activeBook.summary}
                  </p>

                  {activeBook.metrics && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeBook.metrics.map((m) => (
                        <span
                          key={m.label}
                          className="border border-[#0d0e0d]/25 bg-[#f4f1ea] px-2.5 py-1 font-mono text-[11px]"
                        >
                          <strong className="text-[#545954]">{m.label}: </strong>
                          <span className="font-bold text-[#0d0e0d]">{m.value}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {activeBook.stack && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeBook.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#0d0e0d] bg-[#0d0e0d] px-2 py-0.5 font-mono text-[10px] text-[#ece8df] uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {activeBook.githubUrl && (
                    <a
                      href={activeBook.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-[0.12em] text-[#0d0e0d] uppercase underline decoration-[var(--accent-bright)] decoration-2 underline-offset-4 hover:text-[var(--accent)]"
                    >
                      Open GitHub Repository
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
