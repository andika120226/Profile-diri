"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Compass,
  ExternalLink,
  FileText,
  GraduationCap,
  ChevronDown,
} from "lucide-react";
import PageBackground from "@/components/PageBackground";

interface JourneyItem {
  id: string;
  period: string;
  category: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
  image?: string;
  links?: { label: string; url: string; isPdf?: boolean }[];
}

const JOURNEY_DATA: JourneyItem[] = [
  {
    id: "top6-kti-gematik-greenpulse",
    period: "2026",
    category: "Prestasi Riset & KTI",
    title: "Top 6 Finalis (6 Besar) Lomba KTI GEMATIK VI — GREEN PULSE",
    organization: "Tim PEMBOHONK PUBLIK • Universitas Teknokrat Indonesia",
    description:
      "Menyusun Karya Tulis Ilmiah dan membangun prototipe GREEN PULSE: Sistem Peringatan Dini dan Mitigasi Karhutla Lahan Gambut berbasis AIoT (LoRaWAN & model XGBoost v2.4 dengan akurasi risiko 96,4%), peta komando WebGIS Leaflet, klusterisasi laporan warga Haversine 500m, serta audit donasi Save Tree Live Ledger.",
    highlights: [
      "Top 6 Besar Finalis KTI GEMATIK VI 2026 (Tim PEMBOHONK PUBLIK)",
      "Uji telemetri AIoT & model prediksi XGBoost v2.4 (R² = 0,942)",
      "Stack Web: Next.js + NestJS API + PostgreSQL + Leaflet WebGIS",
    ],
    image: "/dokumentasi/top6-gematik-kti.jpg",
    links: [
      {
        label: "Buka Web GREEN PULSE",
        url: "https://greenppulse.netlify.app/",
      },
      {
        label: "Unduh Jurnal KTI (PDF)",
        url: "/dokumentasi/GREEN_PULSE.pdf",
        isPdf: true,
      },
    ],
  },
  {
    id: "juri-panitia-gematik-2026",
    period: "November 2026",
    category: "Kepanitiaan & Akademik",
    title: "Panitia & Tim Penilai (Juri) Lomba Akademik GEMATIK 2026",
    organization: "FTIK Universitas Teknokrat Indonesia",
    description:
      "Dipercaya terlibat dalam proses penilaian dan seleksi Lomba Akademik GEMATIK 2026 untuk menentukan finalis terbaik di berbagai cabang kompetisi teknologi (Web Design, UI/UX Design, Data Science, Capture The Flag, Scientific Papers, Smart Device, Architectural & Poster Design).",
    highlights: [
      "Evaluasi dan kurasi karya peserta menuju tahap final",
      "Kolaborasi langsung bersama tim dosen & pengurus GEMAFTIK FTIK",
    ],
    image: "/dokumentasi/juri-gematik2026.jpg",
  },
  {
    id: "gemastik-xix-sigerux",
    period: "2026",
    category: "Kompetisi Nasional",
    title: "Delegasi GEMASTIK XIX 2026 — Desain Pengalaman Pengguna (UI/UX)",
    organization: "Tim Siger UX • Kemdiktisaintek RI",
    description:
      "Mewakili Universitas Teknokrat Indonesia pada ajang bergengsi tingkat nasional GEMASTIK XIX 2026 divisi Desain Pengalaman Pengguna (UI/UX Design) bersama Muhammad Nafiz di bawah bimbingan Bapak Qadhli Jafar Adrian, Bmm., MIT.",
    highlights: [
      "Riset pengguna mendalam & perancangan solusi UI/UX berdampak sosial",
      "Delegasi resmi Program Studi S1 Teknologi Informasi",
    ],
    image: "/dokumentasi/gemastik-sigerux.jpg",
  },
  {
    id: "compfest-18-ui-aic",
    period: "2026",
    category: "AI Hackathon Nasional",
    title:
      "Peserta COMPFEST 18 Universitas Indonesia — AI Innovation Challenge (AIC)",
    organization: "COMPFEST 18 Fasilkom UI",
    description:
      "Berpartisipasi dalam kompetisi hackathon AI Innovation Challenge (AIC) pada rangkaian COMPFEST 18 yang diselenggarakan oleh Fakultas Ilmu Komputer Universitas Indonesia, merancang inovasi produk berbasis kecerdasan buatan.",
    highlights: [
      "Eksplorasi arsitektur AI terapan dalam sprint hackathon nasional",
      "Pengembangan konsep & validasi solusi produk teknologi (#EncloseTheGap)",
    ],
    image: "/dokumentasi/compfest18.jpg",
  },
  {
    id: "juara1-nasional-uiux-istco",
    period: "2025 – 2026",
    category: "Kejuaraan Nasional",
    title: "Juara 1 Nasional Kategori UI/UX Design — IST.CO",
    organization:
      "Information System Competition • Universitas Malikussaleh, Aceh",
    description:
      "Meraih podium Juara 1 Nasional cabang UI/UX Design bersama rekan tim UKM Programming Teknokrat (PROTEK) melalui karya SigerTrip — inovasi aplikasi pariwisata cerdas berbasis Artificial Intelligence.",
    highlights: [
      "Juara 1 Tingkat Nasional kategori UI/UX Design",
      "Merancang ekosistem wisata pintar SigerTrip berbasis AI",
    ],
    image: "/dokumentasi/universitas.jpg",
  },
  {
    id: "kadiv-mobile-ukm-protek",
    period: "2025 – Sekarang",
    category: "Kepemimpinan Organisasi",
    title: "Ketua Divisi (Kadiv) Mobile Development & Project Lead",
    organization:
      "UKM Programming Teknokrat (PROTEK) & Proyek Technopreneurship",
    description:
      "Memimpin Divisi Mobile Development di UKM Programming Teknokrat (PROTEK), membimbing anggota dalam pengembangan aplikasi Flutter & Dart, sekaligus memimpin proyek Technopreneurship Morph Bandar Lampung (Web, Admin, Mobile Web & Android APK CI/CD).",
    highlights: [
      "Ketua Divisi Mobile UKM Programming Teknokrat (PROTEK)",
      "Rilis ekosistem multi-platform Morph Bandar Lampung dengan GitHub Actions CI/CD",
      "Kolaborasi Tim Gepreek Mas Boy (Kilau CarWash, SyzenCoffee) & Tim ROVER (InfoTani)",
    ],
    image: "/dokumentasi/FTIK Tekno.png",
    links: [
      {
        label: "Web Morph",
        url: "https://frontend-three-smoky-67.vercel.app",
      },
      {
        label: "Mobile Morph",
        url: "https://morph-bandarlampung-mobile.netlify.app",
      },
    ],
  },
  {
    id: "dicoding-indonesia-program",
    period: "2024 – Sekarang",
    category: "Sertifikasi & Kelas Industri",
    title: "Peserta Aktif Program Pengembangan Developer — Dicoding Indonesia",
    organization: "Dicoding Academy",
    description:
      "Mengikuti kelas intensif dan submission proyek berstandar industri di Dicoding Indonesia pada jalur Front-End Web Development, React, dan pemrograman JavaScript modern.",
    highlights: [
      "Menyelesaikan submission proyek aplikasi berbasis studi kasus nyata",
      "Penerapan Clean Code, komponen modular, dan Responsive Web Design",
    ],
  },
  {
    id: "cloud-network-security-infrastructure",
    period: "2024 – 2026",
    category: "Cisco, OwnCloud & Keamanan Jaringan",
    title: "Topologi Cisco, Instalasi OwnCloud & Konfigurasi Keamanan Jaringan",
    organization: "Praktikum & Proyek Infrastruktur IT",
    description:
      "Merancang simulasi topologi jaringan menggunakan Cisco Packet Tracer (VLAN, routing, subnetting), mengonfigurasi server Linux (Ubuntu & Debian), menerapkan praktik Keamanan Jaringan, serta men-deploy layanan Private Cloud mandiri menggunakan OwnCloud.",
    highlights: [
      "Deployment OwnCloud Private Cloud di atas Ubuntu Server",
      "Instalasi, partisi disk & manajemen jaringan Debian Server",
      "Perancangan Topologi Cisco & implementasi dasar Keamanan Jaringan",
    ],
    image: "/dokumentasi/one cloude.png",
  },
];

const EDUCATION_SUMMARY = [
  { name: "Univ. Teknokrat Indonesia", level: "S1 TI (2024–Now)" },
  { name: "SMKN 4 Bandar Lampung", level: "SMK" },
  { name: "SMPN 3 Bandar Lampung", level: "SMP" },
  { name: "SDN 1 Gulak Galik", level: "SD" },
];

export default function JourneyPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end end"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen pt-5 md:pt-24 overflow-x-hidden">
      {/* Background Khusus Halaman Spek Juang (Desktop & Mobile terpisah) */}
      <PageBackground
        desktopSrc="/images/backgrounds/journey-desktop.jpg"
        mobileSrc="/images/backgrounds/journey-mobile.jpg"
        alt="Journey Anime Ruins Archway Background"
        overlayClassName="bg-gradient-to-b from-sky-100/15 via-sky-50/15 to-sky-100/65"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 pb-16 sm:pb-20">
        {/* Header Halaman — Ultra-compact & translucent di HP */}
        <div className="rounded-2xl sm:rounded-3xl border border-white/70 bg-white/45 sm:bg-sky-50/75 p-4 sm:p-10 text-center backdrop-blur-sm sm:backdrop-blur-xl shadow-md sm:shadow-lg shadow-sky-900/10">
          <div className="mx-auto mb-2 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100/90 px-3 py-0.5 text-[10px] sm:text-xs font-bold text-sky-800">
            <Compass className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Milestone &amp; Track Record</span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Spek <span className="text-sky-600">Juang</span> &amp; Perjalanan
          </h1>
          <p className="mx-auto mt-1.5 max-w-2xl text-[11px] sm:text-base font-medium text-slate-700 line-clamp-2 sm:line-clamp-none">
            Rekam jejak pendidikan, kompetisi nasional, riset AIoT, Kadiv
            Mobile PROTEK, Dicoding, Topologi Cisco, OwnCloud &amp; Keamanan
            Jaringan.
          </p>

          {/* Strip Pendidikan Ringkas (2 kolom compact di HP, 4 kolom di Desktop) */}
          <div className="mt-4 sm:mt-7 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 text-left">
            {EDUCATION_SUMMARY.map((edu) => (
              <div
                key={edu.name}
                className="rounded-xl sm:rounded-2xl border border-sky-200/80 bg-white/75 px-2.5 py-2 sm:px-4 sm:py-3 shadow-sm"
              >
                <div className="flex items-center gap-1 text-sky-700">
                  <GraduationCap className="h-3 w-3 shrink-0" />
                  <span className="text-[10px] sm:text-[11px] font-bold">
                    {edu.level}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] sm:text-sm font-extrabold text-slate-900 truncate">
                  {edu.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Vertical Animated Timeline */}
        <div ref={timelineRef} className="relative mt-8 sm:mt-14">
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-0 bottom-0 w-0.5 sm:w-1 rounded-full bg-white/75 md:left-1/2 md:-translate-x-1/2"
          />

          <motion.div
            aria-hidden="true"
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-3 sm:left-4 top-0 bottom-0 w-0.5 sm:w-1 rounded-full bg-gradient-to-b from-sky-500 via-blue-500 to-cyan-400 shadow-[0_0_12px_rgba(14,165,233,0.5)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-4 sm:space-y-12">
            {JOURNEY_DATA.map((item, index) => {
              const isLeftOnDesktop = index % 2 === 0;
              const isExpanded = expandedId === item.id;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isLeftOnDesktop ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Titik Node */}
                  <div className="absolute left-3 sm:left-4 top-5 sm:top-7 z-10 -translate-x-1/2 md:left-1/2">
                    <span className="flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full border-2 border-sky-500 bg-white shadow-md shadow-sky-500/30">
                      <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-sky-500" />
                    </span>
                  </div>

                  {/* Kartu Milestone — Compact Horizontal di Mobile, Full Card di Desktop */}
                  <motion.article
                    initial={{
                      opacity: 0,
                      x: isLeftOnDesktop ? -40 : 40,
                      y: 12,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                    }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="ml-7 sm:ml-11 md:ml-0 w-[calc(100%-1.75rem)] md:w-[46%] overflow-hidden rounded-2xl sm:rounded-3xl border border-white/70 bg-white/50 md:bg-sky-50/80 backdrop-blur-sm md:backdrop-blur-xl shadow-md sm:shadow-lg shadow-sky-900/10 transition hover:border-sky-400"
                  >
                    {/* DESKTOP IMAGE BANNER */}
                    {item.image && (
                      <div className="hidden md:block relative aspect-video w-full overflow-hidden bg-sky-100">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="500px"
                          className="object-cover"
                        />
                      </div>
                    )}

                    <div className="p-3.5 sm:p-6 md:p-7">
                      {/* MOBILE COMPACT HEADER ROW (Thumbnail mini + Judul) */}
                      <div className="flex items-start gap-3">
                        {item.image && (
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white bg-sky-100 shadow-sm md:hidden">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="rounded-full border border-sky-200 bg-sky-100/90 px-2 py-0.5 text-[10px] sm:text-xs font-bold text-sky-800">
                              {item.category}
                            </span>
                            <span className="font-mono text-[10px] sm:text-xs font-bold text-slate-600">
                              {item.period}
                            </span>
                          </div>

                          <h2 className="mt-1.5 text-sm sm:text-lg md:text-xl font-extrabold text-slate-900 leading-snug">
                            {item.title}
                          </h2>
                          <p className="mt-0.5 text-[11px] sm:text-sm font-bold text-sky-700 truncate">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      {/* Deskripsi & Detail: Ringkas / Expandable di HP, selalu tampil di Desktop */}
                      <div
                        className={`${
                          isExpanded ? "block" : "hidden md:block"
                        } mt-3`}
                      >
                        <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                          {item.description}
                        </p>

                        <ul className="mt-3 space-y-1 border-t border-sky-200/70 pt-3">
                          {item.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-[11px] sm:text-xs font-medium text-slate-700"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-500 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Baris Aksi + Tombol Expand khusus HP */}
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        {item.links && item.links.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {item.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-2.5 py-1 sm:px-3.5 sm:py-2 text-[10px] sm:text-xs font-bold text-white shadow-sm transition hover:brightness-110"
                              >
                                {link.isPdf ? (
                                  <FileText className="h-3 w-3" />
                                ) : (
                                  <ExternalLink className="h-3 w-3" />
                                )}
                                <span>{link.label}</span>
                              </a>
                            ))}
                          </div>
                        ) : (
                          <span className="md:hidden" />
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : item.id)
                          }
                          className="inline-flex md:hidden items-center gap-1 rounded-lg border border-sky-200 bg-white/85 px-2.5 py-1 text-[10px] font-bold text-sky-700"
                        >
                          <span>{isExpanded ? "Tutup" : "Lihat Detail"}</span>
                          <ChevronDown
                            className={`h-3 w-3 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
