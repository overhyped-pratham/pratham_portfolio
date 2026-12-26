"use client";

import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
};

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/15 bg-[#070807] text-[#ece8df]"
    >
      <div className="ink-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="halftone-dots-light pointer-events-none absolute bottom-0 left-0 h-48 w-full opacity-[0.06]" />

      <div className="relative mx-auto max-w-[1400px] px-5 pt-24 pb-12 sm:px-8 sm:pt-28">
        <div className="mb-10 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase">
          <span className="bg-[var(--accent-bright)] px-2 py-0.5 font-bold text-[#0d0e0d]">
            CH 08
          </span>
          <span className="text-[var(--accent-bright)]">CONTACT</span>
        </div>

        <div className="grid gap-12 border-b border-white/15 pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-[var(--font-display)] text-5xl leading-[0.9] tracking-tight uppercase sm:text-7xl lg:text-8xl">
              Next Chapter:
              <span className="block text-[var(--accent-bright)]">
                Let&apos;s Build.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9ca39c]">
              Open to collaborating on applied AI, machine learning, computer
              vision, and full-stack product builds.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="chamfer inline-flex items-center gap-2.5 bg-[var(--accent-bright)] px-6 py-3.5 font-mono text-xs font-bold tracking-[0.14em] text-[#0d0e0d] uppercase transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 border border-white/25 px-5 py-3.5 font-mono text-xs font-bold tracking-[0.14em] text-[#ece8df] uppercase transition-colors hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent-bright)]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2.5 lg:col-span-5">
            {SOCIAL_LINKS.map((link) => {
              const Icon = iconMap[link.platform];
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.platform === "email" ? undefined : "_blank"}
                  rel={
                    link.platform === "email" ? undefined : "noopener noreferrer"
                  }
                  className="group flex items-center justify-between border border-white/15 bg-[#121412] px-4 py-3.5 transition-colors hover:border-[var(--accent-bright)]"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-[var(--accent-bright)]" />
                    <div>
                      <span className="block font-mono text-xs font-bold tracking-wider uppercase">
                        {link.label}
                      </span>
                      <span className="block font-mono text-[11px] text-[#9ca39c]">
                        {link.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#9ca39c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-bright)]" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Colophon */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-12 flex-col items-center justify-between border border-white/25 bg-[var(--accent-bright)] p-1.5 text-[#0d0e0d]">
              <span className="font-mono text-[8px] font-bold">VOL</span>
              <span className="font-[var(--font-display)] text-lg leading-none">
                01
              </span>
              <span className="font-mono text-[8px] font-bold">PS</span>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-2xl tracking-wide uppercase">
                End of Volume 01
              </p>
              <p className="font-mono text-[11px] text-[#9ca39c]">
                {PROFILE.name} · Next.js · TypeScript · Tailwind CSS · Framer Motion
              </p>
            </div>
          </div>

          <a
            href="#opening"
            className="inline-flex items-center gap-2 border border-white/25 px-4 py-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)]"
          >
            Read it again
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
