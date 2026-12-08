"use client";

import { motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HeroAnime() {
  return (
    <section className="relative flex h-screen min-h-[640px] w-full items-center justify-center overflow-hidden px-6 pt-16">
      {/* Konten Sambutan Ringkas — Teks saja tanpa kotak/tabel agar background pemandangan terlihat bersih */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.p
          variants={itemVariants}
          className="mb-3 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-sky-900 drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]"
        >
          • Web Portfolio •
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl md:text-7xl drop-shadow-[0_2px_12px_rgba(255,255,255,0.95)]"
        >
          Halo, Saya{" "}
          <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Nuh Andika Haryanto
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-4 max-w-xl text-base font-semibold leading-relaxed text-slate-800 sm:text-xl drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)]"
        >
          Full-Stack Web (React, Next.js &amp; NestJS), Mobile Developer, AIoT
          Enthusiast &amp; Network Explorer.
        </motion.p>
      </motion.div>

      {/* Indikator Scroll-Down */}
      <a
        href="#about-bento"
        aria-label="Scroll ke bagian About Me"
        className="absolute bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-800 transition hover:text-sky-700 drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]"
      >
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em]">
          Scroll
        </span>
        <ChevronDown className="h-5 w-5 animate-bounce text-sky-700" />
      </a>
    </section>
  );
}
