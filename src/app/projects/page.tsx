"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  Smartphone,
  ShieldCheck,
  FileText,
  Sparkles,
  Layers,
} from "lucide-react";
import PageBackground from "@/components/PageBackground";
import { supabase } from "@/lib/supabase";

export interface ProjectLink {
  label: string;
  url: string;
  type?: "web" | "admin" | "mobile" | "apk" | "pdf" | "github";
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Web" | "Mobile" | "AIoT & Jaringan";
  badge?: string;
  team?: string;
  description: string;
  image_url: string;
  tech_stack: string[];
  demo_url?: string;
  github_url?: string;
  extra_links?: ProjectLink[];
}

const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: "morph-bandarlampung",
    title: "Morph Bandar Lampung — Technopreneurship Ecosystem",
    category: "Mobile",
    badge: "Technopreneurship Multi-Platform",
    team: "Lead Mobile & Full-Stack Developer",
    description:
      "Ekosistem aplikasi Technopreneurship terintegrasi yang mencakup Web Publik, Admin Dashboard terproteksi, Progressive Mobile Web App, serta pipeline CI/CD GitHub Actions untuk rilis otomatis APK Android.",
    image_url: "/dokumentasi/FTIK Tekno.png",
    tech_stack: [
      "Next.js",
      "React.js",
      "NestJS API",
      "Flutter / Mobile Web",
      "GitHub Actions CI/CD",
    ],
    demo_url: "https://frontend-three-smoky-67.vercel.app",
    github_url: "https://github.com/andika120226/Morph/actions",
    extra_links: [
      {
        label: "Web Publik",
        url: "https://frontend-three-smoky-67.vercel.app",
        type: "web",
      },
      {
        label: "Admin Dashboard",
        url: "https://frontend-three-smoky-67.vercel.app/admin-login",
        type: "admin",
      },
      {
        label: "Aplikasi Mobile (HP)",
        url: "https://morph-bandarlampung-mobile.netlify.app",
        type: "mobile",
      },
      {
        label: "Unduh APK (GitHub Actions)",
        url: "https://github.com/andika120226/Morph/actions",
        type: "apk",
      },
    ],
  },
  {
    id: "green-pulse-gematik",
    title:
      "GREEN PULSE: AIoT Peatland Early Warning, WebGIS & Crowdsourcing",
    category: "AIoT & Jaringan",
    badge: "Top 6 Finalis KTI GEMATIK VI 2026",
    team: "Tim PEMBOHONK PUBLIK (Nuh Andika H., M. Nafiz, Gilang A.R.)",
    description:
      "Sistem peringatan dini & mitigasi karhutla lahan gambut berbasis telemetri AIoT LoRaWAN, inferensi risiko bara bawah tanah (smoldering) dengan XGBoost v2.4 (akurasi 96,4%, R² = 0,942), klusterisasi laporan warga Haversine 500m berverifikasi EXIF, Community Action Plan, dan audit donasi Save Tree Live Ledger.",
    image_url: "/dokumentasi/top6-gematik-kti.jpg",
    tech_stack: [
      "Next.js",
      "Leaflet WebGIS",
      "NestJS & PostgreSQL",
      "XGBoost v2.4 AIoT",
      "LoRaWAN Telemetry",
    ],
    demo_url: "https://greenppulse.netlify.app/",
    extra_links: [
      {
        label: "Live WebGIS Command Center",
        url: "https://greenppulse.netlify.app/",
        type: "web",
      },
      {
        label: "Baca Jurnal KTI (PDF)",
        url: "/dokumentasi/GREEN_PULSE.pdf",
        type: "pdf",
      },
    ],
  },
  {
    id: "sigertrip-uiux",
    title: "SigerTrip — AI-Powered Smart Tourism Application",
    category: "Mobile",
    badge: "Juara 1 Nasional UI/UX (IST.CO)",
    team: "UKM Programming Teknokrat (PROTEK) & Tim Siger UX",
    description:
      "Inovasi desain aplikasi pariwisata cerdas berbasis Artificial Intelligence yang mempersonalisasi rute perjalanan, rekomendasi destinasi lokal Lampung, dan pengalaman wisata interaktif. Meraih Juara 1 Nasional UI/UX Design di ajang IST.CO Universitas Malikussaleh.",
    image_url: "/dokumentasi/gemastik-sigerux.jpg",
    tech_stack: [
      "Figma",
      "UI/UX Research",
      "Flutter Concept",
      "AI Travel Assistant",
      "Interactive Prototyping",
    ],
  },
  {
    id: "infotani-rover",
    title: "InfoTani — Ekosistem Smart Farming Digital",
    category: "AIoT & Jaringan",
    badge: "Smart Agriculture Ecosystem",
    team: "Tim ROVER",
    description:
      "Platform ekosistem pertanian cerdas (Smart Farming) yang dirancang bersama Tim ROVER untuk membantu petani memantau informasi budidaya, analitik lahan, dan konektivitas rantai pasok agrikultur.",
    image_url: "/dokumentasi/universitas.jpg",
    tech_stack: ["React.js", "Next.js", "NestJS API", "Flutter", "MySQL"],
  },
  {
    id: "syzencoffee-platform",
    title: "SyzenCoffee — Platform Kompetisi & Ekosistem Digital",
    category: "Web",
    badge: "Team Lead Collaboration",
    team: "Tim Gepreek Mas Boy",
    description:
      "Proyek kolaborasi pengembangan platform kompetisi dan ekosistem digital modern dengan arsitektur frontend React/Next.js serta manajemen data backend yang rapi.",
    image_url: "/dokumentasi/compfest18.jpg",
    tech_stack: [
      "React.js",
      "Next.js",
      "NestJS",
      "Prisma ORM",
      "Tailwind CSS",
    ],
  },
  {
    id: "kilau-carwash",
    title: "Kilau CarWash — Ekosistem Web UMKM Cuci Mobil",
    category: "Web",
    badge: "UMKM Digital Branding",
    team: "Tim Gepreek Mas Boy",
    description:
      "Pengembangan website modern untuk layanan bisnis Kilau CarWash guna memperkuat branding, menampilkan katalog paket layanan, serta memperluas kehadiran digital UMKM secara responsif.",
    image_url: "/dokumentasi/Web Kilau CaarWash.png",
    tech_stack: ["React.js", "HTML/CSS", "JavaScript", "Responsive UI", "Netlify"],
    demo_url: "https://kilau-caar-wash.netlify.app/",
    extra_links: [
      {
        label: "Kunjungi Website",
        url: "https://kilau-caar-wash.netlify.app/",
        type: "web",
      },
    ],
  },
  {
    id: "mbg-bandar-lampung",
    title: "Sistem Pemantauan Gizi MBG Kota Bandar Lampung",
    category: "Web",
    badge: "Public Health Dashboard",
    description:
      "Portal web pemantauan gizi program Makan Bergizi Gratis (MBG) Kota Bandar Lampung dengan visualisasi informasi program, standar nutrisi, dan transparansi distribusi.",
    image_url: "/dokumentasi/MBG Bandar Lampung.png",
    tech_stack: ["React.js", "Data Visualization", "Responsive Layout", "Netlify"],
    demo_url: "https://pemantauan-gizi-mbg-kotabandar-lampun.netlify.app/",
    extra_links: [
      {
        label: "Live Demo",
        url: "https://pemantauan-gizi-mbg-kotabandar-lampun.netlify.app/",
        type: "web",
      },
    ],
  },
  {
    id: "portal-teknokrat-ftik",
    title: "Showcase Portal Universitas Teknokrat & FTIK",
    category: "Web",
    badge: "Campus Web Redesign",
    description:
      "Pengembangan antarmuka web profil Universitas Teknokrat Indonesia dan Fakultas Teknik & Ilmu Komputer (FTIK) dengan tata letak modern, cepat, dan ramah perangkat mobile.",
    image_url: "/dokumentasi/Web Teknokrat.png",
    tech_stack: ["React.js", "HTML/CSS", "JavaScript", "UI Redesign", "Netlify"],
    demo_url: "https://web-teknokrat-indonesia.netlify.app/",
    extra_links: [
      {
        label: "Web Universitas",
        url: "https://web-teknokrat-indonesia.netlify.app/",
        type: "web",
      },
      {
        label: "Web FTIK Teknokrat",
        url: "https://web-ftik-teknokrat-indonesia.netlify.app/",
        type: "web",
      },
    ],
  },
  {
    id: "owncloud-private-cloud",
    title: "Private Cloud Storage OwnCloud, Cisco & Linux Server",
    category: "AIoT & Jaringan",
    badge: "Cloud & Network Security",
    description:
      "Implementasi infrastruktur private cloud storage menggunakan OwnCloud di atas Ubuntu & Debian Server, mencakup perancangan topologi Cisco, konfigurasi keamanan jaringan, serta sinkronisasi data aman.",
    image_url: "/dokumentasi/one cloude.png",
    tech_stack: [
      "OwnCloud",
      "Ubuntu & Debian Linux",
      "Cisco Packet Tracer",
      "Network Security",
    ],
  },
];

const categories = ["Semua", "Web", "Mobile", "AIoT & Jaringan"] as const;

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("Semua");

  // Integrasi otomatis fetch dari tabel 'projects' Supabase jika .env.local sudah aktif
  useEffect(() => {
    if (!supabase) return;

    let mounted = true;
    (async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0 && mounted) {
        const mapped: ProjectItem[] = data.map((row: Record<string, unknown>) => ({
          id: String(row.id),
          title: String(row.title),
          category:
            row.category === "Mobile" || row.category === "AIoT & Jaringan"
              ? row.category
              : "Web",
          description: String(row.description || ""),
          image_url: String(row.image_url || "/dokumentasi/FTIK Tekno.png"),
          tech_stack: Array.isArray(row.tech_stack)
            ? row.tech_stack.map(String)
            : [],
          demo_url: row.demo_url ? String(row.demo_url) : undefined,
          github_url: row.github_url ? String(row.github_url) : undefined,
          extra_links: [
            ...(row.demo_url
              ? [{ label: "Live Demo", url: String(row.demo_url), type: "web" as const }]
              : []),
            ...(row.github_url
              ? [{ label: "GitHub", url: String(row.github_url), type: "github" as const }]
              : []),
          ],
        }));

        setProjects([...mapped, ...INITIAL_PROJECTS]);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const filteredProjects =
    activeCategory === "Semua"
      ? projects
      : projects.filter((item) => item.category === activeCategory);

  const getLinkIcon = (type?: ProjectLink["type"]) => {
    switch (type) {
      case "admin":
        return ShieldCheck;
      case "mobile":
      case "apk":
        return Smartphone;
      case "pdf":
        return FileText;
      case "github":
        return Github;
      default:
        return ExternalLink;
    }
  };

  return (
    <div className="relative min-h-screen pt-6 md:pt-24">
      {/* Background Khusus Halaman Projects (Desktop & Mobile terpisah) */}
      <PageBackground
        desktopSrc="/images/backgrounds/projects-desktop.jpg"
        mobileSrc="/images/backgrounds/projects-mobile.jpg"
        alt="Projects Anime Valley Background"
        overlayClassName="bg-gradient-to-b from-sky-100/25 via-sky-50/20 to-sky-100/75"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 pb-16 sm:pb-20">
        {/* Header Halaman Sky-Blue Glassmorphism (Transparan & Ringkas di HP) */}
        <div className="rounded-2xl sm:rounded-3xl border border-white/70 bg-white/45 sm:bg-sky-50/75 p-4 sm:p-10 text-center backdrop-blur-sm sm:backdrop-blur-xl shadow-md sm:shadow-xl shadow-sky-900/10">
          <div className="mx-auto mb-2 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100/90 px-3 py-0.5 text-[10px] sm:text-xs font-bold text-sky-800">
            <Layers className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Portfolio Showcase</span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Featured <span className="text-sky-600">Projects</span> &amp;
            Research
          </h1>
          <p className="mx-auto mt-1.5 max-w-2xl text-[11px] sm:text-base font-medium text-slate-700 line-clamp-2 sm:line-clamp-none">
            Kumpulan proyek pengembangan Web (React, Next.js &amp; NestJS),
            Mobile (Flutter), riset AIoT &amp; WebGIS, desain UI/UX, serta
            infrastruktur jaringan.
          </p>

          {/* Filter Kategori Interaktif */}
          <div className="mt-4 sm:mt-7 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3 py-1 sm:px-4 sm:py-2 text-[11px] sm:text-sm font-bold transition ${
                    isActive
                      ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/30"
                      : "border border-sky-200 bg-white/80 text-slate-700 hover:border-sky-400 hover:bg-sky-50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Layout Responsif: Compact Horizontal Row di HP, Card Grid 2-3 kolom di Desktop */}
        <div className="mt-5 sm:mt-10 grid gap-4 sm:gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-white/70 bg-white/50 sm:bg-sky-50/80 backdrop-blur-sm sm:backdrop-blur-xl shadow-md sm:shadow-xl shadow-sky-900/10 transition duration-300 hover:border-sky-400/80 hover:shadow-2xl hover:shadow-sky-500/20"
            >
              <div className="flex flex-row sm:flex-col items-stretch">
                {/* Thumbnail Gambar: Kotak kecil di kiri saat HP, full aspect-video di Desktop */}
                <div className="relative w-20 sm:w-full shrink-0 sm:aspect-video overflow-hidden bg-sky-100">
                  <Image
                    src={project.image_url}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 96px, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {project.badge && (
                    <span className="hidden sm:inline-flex absolute top-3 left-3 items-center gap-1.5 rounded-full border border-white/80 bg-sky-50/90 px-3 py-1 text-[11px] font-bold text-slate-800 shadow-sm backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-amber-500" />
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Konten Kartu */}
                <div className="flex-1 min-w-0 p-3 sm:p-6">
                  {project.badge && (
                    <span className="inline-flex sm:hidden items-center gap-1 rounded-full bg-sky-100 px-2 py-0.5 text-[9px] font-bold text-sky-800 mb-1">
                      <Sparkles className="h-2.5 w-2.5 text-amber-500" />
                      {project.badge}
                    </span>
                  )}

                  {project.team && (
                    <p className="mb-0.5 sm:mb-1 text-[10px] sm:text-xs font-bold text-sky-700 truncate">
                      {project.team}
                    </p>
                  )}

                  <h2 className="text-sm sm:text-lg font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-sky-700 line-clamp-2">
                    {project.title}
                  </h2>

                  <p className="mt-1 sm:mt-2 text-[11px] sm:text-sm leading-relaxed text-slate-700 line-clamp-1 sm:line-clamp-none">
                    {project.description}
                  </p>

                  {/* Badge Teknologi (Maks 2 di HP agar ringkas) */}
                  <div className="mt-1.5 sm:mt-4 flex flex-wrap gap-1 sm:gap-1.5">
                    {project.tech_stack.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-sky-200 bg-white/80 px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[11px] font-semibold text-sky-900"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech_stack.slice(2).map((tech) => (
                      <span
                        key={tech}
                        className="hidden sm:inline-block rounded-full border border-sky-200 bg-white/85 px-3 py-1 text-[11px] font-semibold text-sky-900"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tombol Link Demo / GitHub / APK / PDF */}
              {project.extra_links && project.extra_links.length > 0 && (
                <div className="border-t border-sky-200/70 bg-white/50 px-3 py-2 sm:px-6 sm:py-4">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.extra_links.map((link) => {
                      const Icon = getLinkIcon(link.type);
                      const isPrimary =
                        link.type === "web" || link.type === "pdf";
                      return (
                        <a
                          key={link.url + link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 rounded-lg sm:rounded-xl px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-bold transition ${
                            isPrimary
                              ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm hover:brightness-110"
                              : "border border-sky-200 bg-white/90 text-slate-800 hover:border-sky-400 hover:bg-sky-50"
                          }`}
                        >
                          <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                          <span>{link.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
