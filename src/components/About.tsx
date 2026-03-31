"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="grid gap-8 rounded-[2rem] border border-slate-200/80 bg-white/74 p-7 shadow-[0_20px_80px_rgba(148,163,184,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_20px_80px_rgba(0,0,0,0.28)] md:gap-12 md:grid-cols-[1.2fr_0.8fr] md:p-12"
    >
      <div className="space-y-6">
        <div className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
          About Me
        </div>
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-4xl">
          Building a clean path into AI, data, and practical digital work.
        </h2>
        <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-white/65 md:text-base">
          I am Arshad Ali, an AI and Data Science learner focused on turning fast learning into real,
          useful skills. My current work is centered on structured study, practical tools, and building
          a portfolio that feels clear, disciplined, and future-ready.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1">
        <div className="rounded-3xl border border-slate-200/80 bg-slate-50/90 p-6 dark:border-white/10 dark:bg-black/30">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-white/40">Current Focus</p>
          <p className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">AI and Data Science</p>
        </div>
        <div className="rounded-3xl border border-slate-200/80 bg-slate-50/90 p-6 dark:border-white/10 dark:bg-black/30">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-white/40">Learning Style</p>
          <p className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">Fast, consistent, project-based</p>
        </div>
      </div>
    </motion.section>
  );
}
