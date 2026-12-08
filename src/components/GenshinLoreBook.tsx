"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  ScrollText,
  Quote,
  Compass,
} from "lucide-react";
import {
  GENSHIN_LORE_CHAPTERS,
  type LoreCategory,
} from "@/data/genshinLore";

const pageVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 32 : -32,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -32 : 32,
  }),
};

export default function GenshinLoreBook() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalChapters = GENSHIN_LORE_CHAPTERS.length;
  const activeChapter = GENSHIN_LORE_CHAPTERS[currentIndex];

  const selectChapter = (nextIndex: number) => {
    if (nextIndex === currentIndex) return;
    setDirection(nextIndex > currentIndex ? 1 : -1);
    setCurrentIndex(nextIndex);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalChapters - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const getCategoryStyle = (category: LoreCategory) => {
    if (category === "Lore Resmi (Canon)") {
      return {
        badge:
          "border-cyan-400/40 bg-cyan-500/15 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.18)]",
        dot: "bg-cyan-400",
        label: "Canon",
      };
    }
    return {
      badge:
        "border-amber-400/45 bg-amber-500/15 text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.18)]",
      dot: "bg-amber-400",
      label: "Teori Fandom",
    };
  };

  const activeCategoryStyle = getCategoryStyle(activeChapter.category);

  return (
    <div className="mt-12">
      {/* Header Buku Lore */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-100/90 px-3.5 py-1 text-xs font-bold text-amber-900 shadow-sm">
            <BookOpen className="h-3.5 w-3.5 text-amber-700" />
            <span>Sumeru Akademiya Restricted Archive</span>
          </div>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Buku Lore Teyvat{" "}
            <span className="bg-gradient-to-r from-amber-600 to-sky-600 bg-clip-text text-transparent">
              (Teyvat Lore Grimoire)
            </span>
          </h3>
          <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">
            Arsip interaktif misteri dunia Teyvat — memadukan Lore Resmi (Canon)
            dan Teori Populer Komunitas.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full border border-sky-200 bg-white/85 px-3.5 py-1.5 font-mono text-xs font-bold text-sky-900 shadow-sm">
          <ScrollText className="h-3.5 w-3.5 text-amber-600" />
          <span>
            Halaman {currentIndex + 1} dari {totalChapters}
          </span>
        </div>
      </div>

      {/* ================================================================
          OPEN BOOK / GRIMOIRE CONTAINER (Aksen Emas + Biru Celestia)
         ================================================================ */}
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-amber-400/40 bg-gradient-to-br from-slate-950/95 via-sky-950/92 to-indigo-950/95 text-slate-100 shadow-2xl shadow-sky-950/35 backdrop-blur-2xl">
        {/* Ornamen Cahaya Celestia & Emas Akademiya */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl"
        />

        {/* Garis Emas Tipis Bagian Atas Grimoire */}
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />

        {/* MOBILE CHAPTER SELECTOR TABS (Hanya tampil di layar < lg) */}
        <div className="block lg:hidden border-b border-amber-400/20 bg-slate-950/60 px-4 py-3.5">
          <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300/90">
            <Sparkles className="h-3 w-3" />
            <span>Pilih Bab Grimoire</span>
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {GENSHIN_LORE_CHAPTERS.map((chap, idx) => {
              const isSelected = idx === currentIndex;
              const style = getCategoryStyle(chap.category);
              return (
                <button
                  key={chap.id}
                  onClick={() => selectChapter(idx)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    isSelected
                      ? "border-amber-400/70 bg-amber-500/20 text-amber-200 shadow-[0_0_15px_rgba(251,191,36,0.2)]"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-sky-400/40"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                  <span>{chap.chapter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP 2-PAGE OPEN BOOK LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* HALAMAN KIRI (Desktop): Daftar Isi / Table of Contents */}
          <aside className="hidden lg:flex lg:col-span-4 flex-col justify-between border-r border-amber-400/25 bg-slate-950/55 p-6 xl:p-7">
            <div>
              <div className="mb-5 flex items-center justify-between border-b border-amber-400/20 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
                    <Compass className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-300/80">
                      Daftar Isi
                    </p>
                    <h4 className="text-sm font-extrabold text-white">
                      Chronicles of Teyvat
                    </h4>
                  </div>
                </div>
              </div>

              {/* Daftar Bab */}
              <div className="space-y-2.5">
                {GENSHIN_LORE_CHAPTERS.map((chap, idx) => {
                  const isSelected = idx === currentIndex;
                  const style = getCategoryStyle(chap.category);
                  return (
                    <button
                      key={chap.id}
                      onClick={() => selectChapter(idx)}
                      className={`group w-full rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                        isSelected
                          ? "border-amber-400/65 bg-gradient-to-r from-amber-500/20 via-sky-500/15 to-transparent shadow-lg shadow-amber-500/10"
                          : "border-white/10 bg-white/[0.03] hover:border-sky-400/35 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[11px] font-bold ${
                            isSelected ? "text-amber-300" : "text-sky-300"
                          }`}
                        >
                          {chap.chapter}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style.badge}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                          />
                          {style.label}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs font-bold leading-snug line-clamp-2 ${
                          isSelected
                            ? "text-white"
                            : "text-slate-300 group-hover:text-white"
                        }`}
                      >
                        {chap.title}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {chap.region} • {chap.readTime}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Legenda Kategori di Bawah Halaman Kiri */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-[11px] text-slate-400">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                <span>Lore Resmi (Canon) — Arsip &amp; Quest In-Game</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span>Teori Fandom — Analisis &amp; Konspirasi Komunitas</span>
              </div>
            </div>
          </aside>

          {/* HALAMAN KANAN: Area Baca Cerita dengan AnimatePresence */}
          <div className="lg:col-span-8 flex flex-col justify-between p-6 sm:p-8 xl:p-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={activeChapter.id}
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                {/* Metadata Atas Bab */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-amber-400/50 bg-amber-500/15 px-3 py-1 font-mono text-xs font-bold text-amber-300">
                    {activeChapter.chapter}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${activeCategoryStyle.badge}`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${activeCategoryStyle.dot}`}
                    />
                    {activeChapter.category}
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-sky-200">
                    <MapPin className="h-3 w-3 text-sky-400" />
                    {activeChapter.region}
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                    <Clock className="h-3 w-3 text-amber-300" />
                    {activeChapter.readTime}
                  </span>
                </div>

                {/* Judul & Ringkasan Pemancing */}
                <h4 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                  {activeChapter.title}
                </h4>

                <p className="mt-3 rounded-2xl border-l-2 border-amber-400 bg-white/[0.04] px-4 py-3 text-sm italic leading-relaxed text-amber-100/90">
                  {activeChapter.summary}
                </p>

                {/* Isi Paragraf Cerita (Nyaman Dibaca, Line-Height Lega) */}
                <div className="mt-6 space-y-4 text-sm sm:text-[15px] leading-7 sm:leading-8 text-slate-200/95">
                  {activeChapter.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Kotak Kutipan Prasasti Kuno (keyTakeaway) */}
                <blockquote className="relative mt-8 overflow-hidden rounded-2xl border border-amber-400/35 bg-gradient-to-r from-amber-500/10 via-sky-500/10 to-indigo-500/10 p-5 sm:p-6">
                  <div className="mb-2 flex items-center gap-2 text-amber-300">
                    <Quote className="h-4 w-4 shrink-0" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em]">
                      Prasasti &amp; Arsip Teyvat
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-medium italic leading-relaxed text-amber-100">
                    {activeChapter.keyTakeaway}
                  </p>
                </blockquote>
              </motion.article>
            </AnimatePresence>

            {/* Navigasi Bawah Buku: Bab Sebelumnya & Bab Selanjutnya */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-amber-400/20 pt-6">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-200 transition hover:border-amber-400/50 hover:bg-amber-500/15 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Bab Sebelumnya</span>
              </button>

              <span className="font-mono text-xs font-bold text-amber-300/90">
                Halaman {currentIndex + 1} dari {totalChapters}
              </span>

              <button
                onClick={handleNext}
                disabled={currentIndex === totalChapters - 1}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-400/45 bg-amber-500/20 px-4 py-2.5 text-xs sm:text-sm font-bold text-amber-200 transition hover:bg-amber-500/30 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Bab Selanjutnya</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Garis Emas Tipis Bagian Bawah Grimoire */}
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-sky-400/70 to-transparent" />
      </div>
    </div>
  );
}
