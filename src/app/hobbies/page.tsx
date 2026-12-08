"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Palette,
  Gamepad2,
  Sparkles,
  Copy,
  Check,
  X,
  ZoomIn,
  Star,
  Flame,
  Droplets,
  Zap,
  Shield,
  Camera,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import PageBackground from "@/components/PageBackground";
import GenshinLoreBook from "@/components/GenshinLoreBook";
import {
  GENSHIN_PROFILE,
  GENSHIN_CHARACTERS,
  GENSHIN_STAT_PANELS,
  GENSHIN_MOMENT_GALLERY,
  type GenshinCharacter,
} from "@/data/gaming";
import { supabase } from "@/lib/supabase";

interface DrawingItem {
  id: string;
  title: string;
  category: "Anime Studies A5" | "Digital & Concept A5" | "Mixed Media A5";
  src: string;
  aspect: string;
}

const DRAWING_FILES = [
  "couple.jpg",
  "monster.jpg",
  "1768809587708.jpg",
  "1768809587718.jpg",
  "1768809587728.jpg",
  "1768809587740.jpg",
  "1768809587750.jpg",
  "1768809587761.jpg",
  "1768809587772.jpg",
  "1768809587782.jpg",
  "1768809587793.jpg",
  "1768809587803.jpg",
  "1768809587813.jpg",
  "1768809587836.jpg",
  "1768809587848.jpg",
  "1768809587859.jpg",
  "1768809587869.jpeg",
  "1768809587881.jpg",
  "1768809587895.jpg",
  "1768809587913.jpg",
  "1768809587932.jpg",
  "1768809587947.jpg",
  "1768809587958.jpg",
  "1768809587971.jpg",
  "1768809587983.jpg",
  "1768809587997.jpg",
  "1768809588014.jpg",
  "1768809588027.jpg",
  "1768809588038.jpg",
  "1768809588050.jpg",
  "1768809588059.jpg",
  "1768809588072.jpg",
  "1768809588084.jpg",
  "1768809588094.jpg",
  "1768809588105.jpg",
  "1768809588116.jpg",
  "1768809588125.jpg",
  "1768809588137.jpg",
  "1768809588148.jpg",
  "1768844086204.jpg",
];

const SKETCH_CATEGORIES: DrawingItem["category"][] = [
  "Anime Studies A5",
  "Digital & Concept A5",
  "Mixed Media A5",
];

const ASPECT_CLASSES = ["aspect-[4/5]", "aspect-[3/4]", "aspect-square"];

const INITIAL_DRAWINGS: DrawingItem[] = DRAWING_FILES.map((file, idx) => ({
  id: `draw-${idx + 1}`,
  title:
    file === "couple.jpg"
      ? "Duo Character Dynamic Sketch"
      : file === "monster.jpg"
      ? "Dark Fantasy Creature Concept"
      : `Sketchbook Study #${idx - 1}`,
  category: SKETCH_CATEGORIES[idx % SKETCH_CATEGORIES.length],
  src: `/gambar/${file}`,
  aspect: ASPECT_CLASSES[idx % ASPECT_CLASSES.length],
}));

const sketchbookTabs = [
  "Semua",
  "Anime Studies A5",
  "Digital & Concept A5",
  "Mixed Media A5",
] as const;

export default function HobbiesPage() {
  const [drawings, setDrawings] = useState<DrawingItem[]>(INITIAL_DRAWINGS);
  const [activeBook, setActiveBook] =
    useState<(typeof sketchbookTabs)[number]>("Semua");
  const [lightbox, setLightbox] = useState<{
    items: { src: string; title: string; subtitle?: string }[];
    index: number;
  } | null>(null);
  const [copiedUid, setCopiedUid] = useState(false);

  const activeLightboxItem = lightbox ? lightbox.items[lightbox.index] : null;

  const handlePrevLightbox = () => {
    setLightbox((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        index: (prev.index - 1 + prev.items.length) % prev.items.length,
      };
    });
  };

  const handleNextLightbox = () => {
    setLightbox((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        index: (prev.index + 1) % prev.items.length,
      };
    });
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrevLightbox();
      else if (e.key === "ArrowRight") handleNextLightbox();
      else if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  // Otomatis fetch gambar tambahan dari tabel 'drawings' Supabase bila .env.local aktif
  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    (async () => {
      const { data, error } = await supabase
        .from("drawings")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0 && mounted) {
        const mapped: DrawingItem[] = data.map((row: Record<string, unknown>) => ({
          id: String(row.id),
          title: String(row.title),
          category:
            row.category === "Digital & Concept A5" ||
            row.category === "Mixed Media A5"
              ? row.category
              : "Anime Studies A5",
          src: String(row.image_url),
          aspect: "aspect-[4/5]",
        }));
        setDrawings([...mapped, ...INITIAL_DRAWINGS]);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const filteredDrawings =
    activeBook === "Semua"
      ? drawings
      : drawings.filter((item) => item.category === activeBook);

  const handleCopyUid = () => {
    navigator.clipboard.writeText(GENSHIN_PROFILE.uid);
    setCopiedUid(true);
    setTimeout(() => setCopiedUid(false), 2000);
  };

  const getElementIcon = (key: GenshinCharacter["elementKey"]) => {
    switch (key) {
      case "pyro":
        return Flame;
      case "hydro":
        return Droplets;
      case "electro":
        return Zap;
      case "geo":
        return Shield;
    }
  };

  return (
    <div className="relative min-h-screen pt-6 md:pt-24">
      {/* Background Khusus Halaman Hobi (Desktop & Mobile terpisah) */}
      <PageBackground
        desktopSrc="/images/backgrounds/hobbies-desktop.jpg"
        mobileSrc="/images/backgrounds/hobbies-mobile.jpg"
        alt="Hobbies Genshin Meadow Background"
        overlayClassName="bg-gradient-to-b from-sky-100/25 via-sky-50/20 to-sky-100/75"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 pb-16 sm:pb-20 space-y-10 sm:space-y-16">
        {/* ================================================================
            SECTION 1: GALERI MENGGAMBAR (OPEN SKETCHBOOK & MASONRY)
           ================================================================ */}
        <section>
          <div className="rounded-2xl sm:rounded-3xl border border-white/70 bg-white/45 sm:bg-sky-50/75 p-4 sm:p-10 text-center backdrop-blur-sm sm:backdrop-blur-xl shadow-md sm:shadow-xl shadow-sky-900/10">
            <div className="mx-auto mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100 px-3 py-1 text-[11px] sm:text-xs font-bold text-sky-800">
              <Palette className="h-3.5 w-3.5" />
              <span>Open Sketchbook &amp; Illustration</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Hobi <span className="text-sky-600">Menggambar</span> &amp;
              Ilustrasi
            </h1>
            <p className="mx-auto mt-2.5 max-w-2xl text-xs sm:text-base font-medium text-slate-600">
              Koleksi buku sketsa (Anime Studies A5, Digital &amp; Concept A5,
              Mixed Media A5). Klik gambar mana saja untuk membuka mode{" "}
              <span className="font-bold text-sky-700">Lightbox</span>.
            </p>

            {/* Filter Buku Sketsa (Compact di HP) */}
            <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2">
              {sketchbookTabs.map((book) => {
                const isActive = activeBook === book;
                return (
                  <button
                    key={book}
                    onClick={() => setActiveBook(book)}
                    className={`rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-sm font-bold transition ${
                      isActive
                        ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/30"
                        : "border border-sky-200 bg-white/80 text-slate-700 hover:border-sky-400 hover:bg-sky-50"
                    }`}
                  >
                    {book}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Masonry Layout (2 kolom compact di HP agar tidak menutupi layar) */}
          <div className="mt-6 sm:mt-10 columns-2 lg:columns-3 gap-3 sm:gap-5 space-y-3 sm:space-y-5">
            {filteredDrawings.map((art, index) => (
              <motion.figure
                key={art.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                onClick={() =>
                  setLightbox({
                    items: filteredDrawings.map((d) => ({
                      src: d.src,
                      title: d.title,
                      subtitle: d.category,
                    })),
                    index,
                  })
                }
                className="group relative cursor-pointer break-inside-avoid overflow-hidden rounded-2xl sm:rounded-3xl border-2 sm:border-4 border-white/85 bg-sky-50/80 shadow-lg sm:shadow-xl backdrop-blur-md transition hover:border-sky-400"
              >
                <div className={`relative w-full ${art.aspect} overflow-hidden`}>
                  <Image
                    src={art.src}
                    alt={art.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                  <div className="absolute top-2 right-2 sm:top-3 sm:right-3 rounded-full bg-white/90 p-1.5 sm:p-2 text-sky-700 opacity-0 shadow-md backdrop-blur-md transition group-hover:opacity-100">
                    <ZoomIn className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>

                  <figcaption className="absolute bottom-0 inset-x-0 p-2.5 sm:p-5">
                    <span className="inline-block rounded-full bg-sky-50/90 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold text-sky-800">
                      {art.category}
                    </span>
                    <h3 className="mt-1 text-xs sm:text-base font-bold text-white line-clamp-1">
                      {art.title}
                    </h3>
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </div>
        </section>

        {/* ================================================================
            SECTION 2: GAMING SHOWCASE (GENSHIN IMPACT + BUKU LORE TEYVAT)
           ================================================================ */}
        <section className="rounded-2xl sm:rounded-3xl border border-white/70 bg-white/50 sm:bg-sky-50/75 p-4 sm:p-10 shadow-lg sm:shadow-2xl shadow-sky-900/15 backdrop-blur-sm sm:backdrop-blur-xl">
          {/* Header Traveler Profile Card */}
          <div className="flex flex-col justify-between gap-6 border-b border-sky-200/80 pb-8 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-amber-400 shadow-md">
                <Image
                  src={GENSHIN_PROFILE.avatar}
                  alt="Traveler Avatar"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-800">
                  <Gamepad2 className="h-3.5 w-3.5" />
                  <span>
                    Genshin Impact • {GENSHIN_PROFILE.server} Server
                  </span>
                </div>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Traveler Showcase &amp; Library
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-600">
                  {GENSHIN_PROFILE.signature}
                </p>
              </div>
            </div>

            {/* Kartu UID & Adventure Rank */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-2xl border border-sky-200 bg-white/85 px-4 py-2.5 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Server / Rank
                </p>
                <p className="text-sm font-extrabold text-sky-700">
                  {GENSHIN_PROFILE.server} • {GENSHIN_PROFILE.adventureRank}
                </p>
              </div>

              <button
                onClick={handleCopyUid}
                className="group flex items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50/90 px-4 py-2.5 text-left shadow-sm transition hover:bg-amber-100"
                title="Klik untuk menyalin UID"
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    Player UID (Klik Salin)
                  </p>
                  <p className="font-mono text-sm sm:text-base font-extrabold text-slate-900">
                    {GENSHIN_PROFILE.uid}
                  </p>
                </div>
                {copiedUid ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4 text-amber-700 transition group-hover:scale-110" />
                )}
              </button>
            </div>
          </div>

          {/* Gacha Character Showcase Grid */}
          <div className="mt-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 sm:text-xl">
                <Sparkles className="h-5 w-5 text-amber-500" />
                <span>Featured Party &amp; Gacha Roster</span>
              </h3>
              <span className="text-xs font-semibold text-slate-500">
                Klik kartu karakter untuk membuka detail build
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {GENSHIN_CHARACTERS.map((char, charIdx) => {
                const ElementIcon = getElementIcon(char.elementKey);
                return (
                  <motion.article
                    key={char.name}
                    whileHover={{ y: -6, scale: 1.01 }}
                    onClick={() =>
                      setLightbox({
                        items: GENSHIN_CHARACTERS.map((c) => ({
                          src: c.statImage,
                          title: `${c.name} — Character Build & Stats`,
                          subtitle: `${c.element} • ${c.weapon}`,
                        })),
                        index: charIdx,
                      })
                    }
                    className={`group relative cursor-pointer overflow-hidden rounded-2xl sm:rounded-3xl border bg-gradient-to-b ${char.cardBg} p-2.5 sm:p-4 shadow-md transition hover:shadow-xl`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${char.badgeColor}`}
                      >
                        <ElementIcon className="h-3 w-3" />
                        {char.element}
                      </span>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: char.rarity }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3 w-3 fill-amber-400 text-amber-500"
                          />
                        ))}
                      </div>
                    </div>

                    <div className="relative mt-3 aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white bg-sky-100 shadow-inner">
                      <Image
                        src={char.image}
                        alt={char.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 260px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-2.5 right-2.5">
                        <p className="text-base font-extrabold text-white">
                          {char.name}
                        </p>
                        <p className="text-[11px] text-slate-200 line-clamp-1">
                          {char.title}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-700">
                        <span className="text-slate-500">Weapon:</span>
                        <span className="font-bold">{char.weapon}</span>
                      </div>
                      <div className="flex justify-between text-slate-700">
                        <span className="text-slate-500">Constellation:</span>
                        <span className="font-bold text-sky-700">
                          {char.constellation}
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* ==============================================================
              BUKU LORE TEYVAT (TEYVAT LORE GRIMOIRE) — INTERAKTIF 6 BAB
             ============================================================== */}
          <GenshinLoreBook />

          {/* Galeri Panel Statistik Karakter */}
          <div className="mt-10 sm:mt-12 border-t border-sky-200/80 pt-6 sm:pt-8">
            <h3 className="mb-4 text-base sm:text-lg font-extrabold text-slate-900">
              In-Game Character Stats &amp; Artifact Builds
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {GENSHIN_STAT_PANELS.map((panel, panelIdx) => (
                <div
                  key={panel.src}
                  onClick={() =>
                    setLightbox({
                      items: GENSHIN_STAT_PANELS.map((p) => ({
                        src: p.src,
                        title: p.title,
                        subtitle: `Genshin Impact UID: ${GENSHIN_PROFILE.uid}`,
                      })),
                      index: panelIdx,
                    })
                  }
                  className="group relative aspect-video cursor-pointer overflow-hidden rounded-2xl border-2 border-white bg-sky-100 shadow-md transition hover:border-sky-400"
                >
                  <Image
                    src={panel.src}
                    alt={panel.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-0 transition group-hover:opacity-100 flex items-end p-4">
                    <span className="text-xs font-bold text-white">
                      Klik perbesar {panel.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Galeri Screenshot Momen Petualangan */}
          <div className="mt-8 sm:mt-10 border-t border-sky-200/80 pt-6 sm:pt-8">
            <h3 className="mb-4 flex items-center gap-2 text-base sm:text-lg font-extrabold text-slate-900">
              <Camera className="h-5 w-5 text-sky-600" />
              <span>Teyvat Adventure &amp; Story Moments</span>
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {GENSHIN_MOMENT_GALLERY.map((moment, momentIdx) => (
                <div
                  key={moment.src}
                  onClick={() =>
                    setLightbox({
                      items: GENSHIN_MOMENT_GALLERY.map((m) => ({
                        src: m.src,
                        title: m.title,
                        subtitle: "Genshin Impact Gallery",
                      })),
                      index: momentIdx,
                    })
                  }
                  className="group relative aspect-video cursor-pointer overflow-hidden rounded-2xl border-2 border-white bg-sky-100 shadow-md transition hover:border-sky-400"
                >
                  <Image
                    src={moment.src}
                    alt={moment.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ================================================================
          MODAL LIGHTBOX (ZOOM + PANAH KANAN/KIRI + KEYBOARD SUPPORT)
         ================================================================ */}
      <AnimatePresence>
        {lightbox && activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-white bg-white shadow-2xl"
            >
              <button
                onClick={() => setLightbox(null)}
                aria-label="Tutup Lightbox"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 rounded-full bg-white/90 p-2 text-slate-800 shadow-md transition hover:bg-sky-50"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Area Gambar + Tombol Arrow Kiri / Kanan */}
              <div className="relative h-[62vh] sm:h-[75vh] w-full bg-slate-100">
                <Image
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title}
                  fill
                  sizes="90vw"
                  className="object-contain p-2 sm:p-4"
                />

                {lightbox.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevLightbox}
                      aria-label="Gambar Sebelumnya"
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-sky-200 bg-white/90 text-slate-800 shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-sky-500 hover:text-white"
                    >
                      <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextLightbox}
                      aria-label="Gambar Selanjutnya"
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-sky-200 bg-white/90 text-slate-800 shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-sky-500 hover:text-white"
                    >
                      <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-slate-100 bg-white px-5 py-3.5 sm:px-6 sm:py-4">
                <div className="min-w-0">
                  {activeLightboxItem.subtitle && (
                    <p className="text-xs font-bold text-sky-600 truncate">
                      {activeLightboxItem.subtitle}
                    </p>
                  )}
                  <h3 className="text-sm sm:text-lg font-extrabold text-slate-900 truncate">
                    {activeLightboxItem.title}
                  </h3>
                </div>
                {lightbox.items.length > 1 && (
                  <span className="shrink-0 rounded-full bg-sky-100 px-3 py-1 font-mono text-xs font-bold text-sky-800">
                    {lightbox.index + 1} / {lightbox.items.length}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
