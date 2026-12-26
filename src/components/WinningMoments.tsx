"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, X, Trophy } from "lucide-react";

interface WinPhoto {
  id: string;
  src: string;
  alt: string;
  tag: string;
  title: string;
  caption: string;
  tilt: number;
  span?: string;
}

const WIN_PHOTOS: WinPhoto[] = [
  {
    id: "squidhack-cheque",
    src: "/wins/squidhack-cheque.jpg",
    alt: "Pratham Shaliya holding the SquidHack 2026 Best Social Impact Project ₹5,000 cheque",
    tag: "SQUIDHACK 2026",
    title: "Best Social Impact Project",
    caption: "₹5,000 cheque · SAGE University Indore · 23/08/26",
    tilt: -2,
    span: "md:col-span-2",
  },
  {
    id: "nexathon-trophy",
    src: "/wins/nexathon-trophy.jpg",
    alt: "Pratham Shaliya holding the Nexathon trophy inside the Nexathon frame",
    tag: "NEXATHON",
    title: "Trophy Moment",
    caption: "2nd Place · Think · Code · Create",
    tilt: 1.8,
  },
  {
    id: "prize-keyboard",
    src: "/wins/prize-keyboard.jpg",
    alt: "Pratham Shaliya receiving a HIVE 65 gaming keyboard and certificate",
    tag: "PRIZE & CERT",
    title: "Hardware Prize Handover",
    caption: "HIVE 65 keyboard & certificate recognition",
    tilt: -1.4,
  },
  {
    id: "stage-indore",
    src: "/wins/stage-indore.jpg",
    alt: "Pratham Shaliya speaking on stage in Indore",
    tag: "ON STAGE",
    title: "Wrap Up — Indore",
    caption: "Speaking & sharing on stage",
    tilt: 2.2,
  },
  {
    id: "team-selfie",
    src: "/wins/team-selfie.jpg",
    alt: "Team selfie outdoors after an event",
    tag: "THE CREW",
    title: "Team Snapshot",
    caption: "Building & shipping with teammates",
    tilt: -1.8,
  },
  {
    id: "event-portrait",
    src: "/wins/event-portrait.jpg",
    alt: "Pratham Shaliya portrait in front of blue clock wall",
    tag: "EVENT DAY",
    title: "On The Clock",
    caption: "Hackathon & event portrait",
    tilt: 1.4,
  },
  {
    id: "campus-candid",
    src: "/wins/campus-candid.jpg",
    alt: "Pratham Shaliya candid portrait outside campus building",
    tag: "CANDID",
    title: "Sleeves Rolled Up",
    caption: "Between builds & campus sprints",
    tilt: -1.2,
  },
];

export function WinningMoments() {
  const [selected, setSelected] = useState<WinPhoto | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="winning"
      className="paper-surface relative overflow-hidden border-t-2 border-[#0d0e0d] py-24 sm:py-28"
    >
      <div className="halftone-dots pointer-events-none absolute -left-8 top-16 h-60 w-44 opacity-[0.09]" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-14 flex flex-col justify-between gap-4 border-b-2 border-[#0d0e0d] pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-2 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
              <span className="inline-flex items-center gap-1.5 bg-[#0d0e0d] px-2 py-0.5 text-[#ece8df]">
                <Trophy className="h-3 w-3 text-[var(--accent-bright)]" />
                OFF THE PAGE
              </span>
              <span className="text-[var(--accent)]">WINNING MOMENTS</span>
            </div>
            <h2 className="font-[var(--font-display)] text-5xl leading-[0.92] tracking-tight text-[#0d0e0d] uppercase sm:text-7xl">
              Proof in <span className="text-stroke-ink">Frames</span>
            </h2>
          </div>

          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#545954] uppercase">
            <Camera className="h-3.5 w-3.5 text-[var(--accent)]" />
            Hover for color · Click to inspect
          </p>
        </motion.div>

        {/* Tilted polaroid snapshot wall */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {WIN_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelected(photo)}
              initial={{ opacity: 0, y: 28, rotate: photo.tilt * 1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.tilt }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ rotate: 0, y: -8, scale: 1.03, zIndex: 20 }}
              transition={{
                duration: 0.38,
                delay: (idx % 4) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative flex flex-col border-2 border-[#0d0e0d] bg-[#f4f1ea] p-3 pb-4 text-left shadow-[6px_6px_0px_#0d0e0d] transition-shadow hover:shadow-[10px_10px_0px_var(--accent-bright)] ${
                photo.span ?? ""
              }`}
            >
              {/* Masking tape strip */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 rotate-[1.5deg] border border-[#0d0e0d]/25 bg-[#e6dfd1]/85"
              />

              <div className="relative h-64 w-full overflow-hidden border border-[#0d0e0d] bg-[#141614] sm:h-72">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover object-top grayscale-[35%] contrast-[1.06] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                <span className="absolute left-2 top-2 bg-[#0d0e0d] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[var(--accent-bright)] uppercase">
                  {photo.tag}
                </span>
              </div>

              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-[var(--font-display)] text-xl leading-tight tracking-tight text-[#0d0e0d] uppercase">
                    {photo.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[10px] text-[#545954]">
                    {photo.caption}
                  </p>
                </div>
                <span className="font-mono text-[10px] font-bold text-[#0d0e0d]/45">
                  #{String(idx + 1).padStart(2, "0")}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0d0e0d]/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl border-2 border-[#ece8df] bg-[#f4f1ea] p-4 shadow-[10px_10px_0px_var(--accent-bright)] sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close photo preview"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center border-2 border-[#0d0e0d] bg-[#ece8df] text-[#0d0e0d] transition-colors hover:bg-[#0d0e0d] hover:text-[#ece8df]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="max-h-[70vh] overflow-hidden border-2 border-[#0d0e0d] bg-[#0d0e0d]">
                <img
                  src={selected.src}
                  alt={selected.alt}
                  className="mx-auto max-h-[70vh] w-auto object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="bg-[#0d0e0d] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[var(--accent-bright)] uppercase">
                    {selected.tag}
                  </span>
                  <h3 className="mt-2 font-[var(--font-display)] text-3xl text-[#0d0e0d] uppercase">
                    {selected.title}
                  </h3>
                  <p className="font-mono text-xs text-[#545954]">
                    {selected.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
