"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Download } from "lucide-react";
import TypingText from "./3d/TypingText";
import ParticlesBg from "./3d/ParticlesBg";
import ThreeBackground from "./3d/ThreeBackground";

export default function Hero() {
  const handleDownloadCv = () => {
    window.open("/cv.pdf", "_blank", "noopener,noreferrer");

    const link = document.createElement("a");
    link.href = "/cv.pdf";
    link.download = "Arshad-Ali-CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleContactScroll = () => {
    const contactSection = document.getElementById("contact");

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 text-center md:px-10">
      <ThreeBackground />
      <ParticlesBg />

      <div className="absolute left-[-200px] top-[-200px] h-[500px] w-[500px] bg-violet-500/14 blur-[150px] dark:bg-purple-600/30" />
      <div className="absolute bottom-[-200px] right-[-200px] h-[500px] w-[500px] bg-sky-500/14 blur-[150px] dark:bg-blue-600/30" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="z-10 mx-auto max-w-5xl rounded-[2rem] border border-slate-300/80 bg-white/78 px-6 py-10 shadow-[0_24px_80px_rgba(100,116,139,0.14)] backdrop-blur-xl dark:border-white/10 dark:bg-black/25 dark:shadow-[0_30px_120px_rgba(0,0,0,0.45)] md:px-10 md:py-14"
      >
        <div className="mx-auto mb-6 inline-flex items-center gap-3 rounded-full border border-slate-300/80 bg-white/88 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-white/70">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          AI and Data Science Portfolio
        </div>

        <h1 className="font-heading bg-gradient-to-r from-slate-950 via-violet-800 to-blue-700 bg-clip-text text-5xl font-semibold tracking-[-0.04em] text-transparent dark:from-purple-400 dark:via-blue-400 dark:to-cyan-400 md:text-7xl">
          Arshad Ali
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-700 dark:text-white/60 md:text-base">
          A cleaner, more confident portfolio built around learning momentum, modern presentation, and practical growth.
        </p>

        <TypingText />

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button
            type="button"
            onClick={handleDownloadCv}
            className="h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 px-6 text-white hover:scale-105 transition"
          >
            <Download className="mr-2" /> Download CV
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleContactScroll}
            className="h-12 rounded-2xl border-slate-300/80 bg-white/88 px-6 text-slate-950 hover:scale-105 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 transition"
          >
            <Mail className="mr-2" /> Contact
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
