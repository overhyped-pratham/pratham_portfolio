"use client";

import { motion } from "framer-motion";
import { Brain, Eye, Layers, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const PANELS = [
  {
    num: "01",
    icon: Brain,
    title: "ML & Deep Learning",
    text: "Hands-on exploration with Scikit-learn, XGBoost, PyTorch, GRU networks, and Conditional U-Net architectures.",
  },
  {
    num: "02",
    icon: Eye,
    title: "Computer Vision",
    text: "Building visual pipelines combining OpenCV, MediaPipe, and YOLOv8 for real-time monitoring systems.",
  },
  {
    num: "03",
    icon: Layers,
    title: "Full-Stack Systems",
    text: "Connecting FastAPI backends and WebSockets to responsive React, Vite, TypeScript, and Tailwind CSS frontends.",
  },
  {
    num: "04",
    icon: Sparkles,
    title: "Hackathons to Products",
    text: "Turning technical ideas into functional prototypes and exploring practical ways to deploy them.",
  },
];

export function About() {
  return (
    <section id="about" className="paper-surface relative py-24 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b-2 border-[#0d0e0d] pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
              <span className="bg-[#0d0e0d] px-2 py-0.5 text-[#ece8df]">CH 04</span>
              <span className="text-[var(--accent)]">THE BUILDER</span>
            </div>
            <h2 className="font-[var(--font-display)] text-5xl leading-[0.92] tracking-tight text-[#0d0e0d] uppercase sm:text-7xl">
              About <span className="text-stroke-ink">Me</span>
            </h2>
          </div>
          <p className="max-w-md font-[var(--font-serif)] text-xl italic text-[#0d0e0d]">
            Practical software, applied AI, and continuous building from Ujjain &amp; Indore.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Education & Intro main panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="panel-shadow border-2 border-[#0d0e0d] bg-[#f4f1ea] p-6 sm:p-8 lg:col-span-5"
          >
            <div className="mb-5 flex items-center justify-between border-b-2 border-[#0d0e0d] pb-3 font-mono text-[11px] font-bold uppercase">
              <span className="text-[var(--accent)]">ACADEMIC FILE</span>
              <span>{PROFILE.graduationYear}</span>
            </div>

            <h3 className="font-[var(--font-display)] text-3xl text-[#0d0e0d] uppercase sm:text-4xl">
              {PROFILE.college}
            </h3>
            <p className="mt-1 font-mono text-xs font-semibold text-[#545954] uppercase">
              {PROFILE.education}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 font-mono">
              <div className="border-2 border-[#0d0e0d] bg-[#ece8df] p-3">
                <span className="block text-[10px] font-bold text-[#545954] uppercase">
                  Semester
                </span>
                <span className="mt-1 block text-base font-bold text-[#0d0e0d]">
                  {PROFILE.semester}
                </span>
              </div>
              <div className="border-2 border-[#0d0e0d] bg-[#0d0e0d] p-3 text-[#ece8df]">
                <span className="block text-[10px] font-bold text-[#9ca39c] uppercase">
                  CGPA
                </span>
                <span className="mt-1 block text-base font-bold text-[var(--accent-bright)]">
                  {PROFILE.cgpa} / 10
                </span>
              </div>
              <div className="border-2 border-[#0d0e0d] bg-[#ece8df] p-3">
                <span className="block text-[10px] font-bold text-[#545954] uppercase">
                  Graduation
                </span>
                <span className="mt-1 block text-base font-bold text-[#0d0e0d]">
                  {PROFILE.graduationYear}
                </span>
              </div>
              <div className="border-2 border-[#0d0e0d] bg-[#ece8df] p-3">
                <span className="block text-[10px] font-bold text-[#545954] uppercase">
                  Location
                </span>
                <span className="mt-1 block text-base font-bold text-[#0d0e0d]">
                  Indore, IN
                </span>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#2c302c]">
              {PROFILE.shortIntro}
            </p>
          </motion.div>

          {/* 4 numbered focus panels */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {PANELS.map((panel, idx) => {
              const Icon = panel.icon;
              return (
                <motion.div
                  key={panel.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="panel-shadow flex flex-col justify-between border-2 border-[#0d0e0d] bg-[#f4f1ea] p-6"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center border-2 border-[#0d0e0d] bg-[var(--accent-bright)] text-[#0d0e0d]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-[var(--font-display)] text-3xl text-[#0d0e0d]/25">
                        {panel.num}
                      </span>
                    </div>
                    <h3 className="font-[var(--font-display)] text-2xl tracking-tight text-[#0d0e0d] uppercase">
                      {panel.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3c413c]">
                      {panel.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
