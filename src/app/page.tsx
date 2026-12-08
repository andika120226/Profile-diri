import Image from "next/image";
import Link from "next/link";
import HeroAnime from "@/components/HeroAnime";
import PageBackground from "@/components/PageBackground";
import {
  Trophy,
  Award,
  Users,
  ShieldCheck,
  BookOpen,
  Code2,
  Smartphone,
  Database,
  Wrench,
  Globe,
  Layers,
  FileCode2,
  Paintbrush,
  MapPin,
  Cpu,
  Server,
  Cloud,
  GitBranch,
  Rocket,
  Network,
  Figma,
  Image as ImageIcon,
  Zap,
  GraduationCap,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

interface TechItem {
  name: string;
  icon: LucideIcon;
}

interface TechCategory {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: string;
  items: TechItem[];
}

const techCategories: TechCategory[] = [
  {
    title: "Web Frontend",
    subtitle: "React & Next.js Modern Ecosystem",
    icon: Globe,
    accent: "text-sky-700 bg-sky-100 border-sky-200",
    items: [
      { name: "React.js", icon: Code2 },
      { name: "Next.js", icon: Zap },
      { name: "TypeScript", icon: FileCode2 },
      { name: "Tailwind CSS", icon: Paintbrush },
      { name: "HTML/CSS", icon: Globe },
      { name: "JavaScript", icon: Code2 },
      { name: "Leaflet WebGIS", icon: MapPin },
    ],
  },
  {
    title: "API, Backend & Database",
    subtitle: "NestJS API Architecture, AIoT & Cloud",
    icon: Server,
    accent: "text-blue-700 bg-blue-100 border-blue-200",
    items: [
      { name: "NestJS (API & Backend)", icon: Server },
      { name: "Prisma ORM", icon: Layers },
      { name: "PostgreSQL", icon: Database },
      { name: "MySQL", icon: Database },
      { name: "Supabase", icon: Zap },
      { name: "XGBoost AIoT", icon: Cpu },
      { name: "OwnCloud & Linux", icon: Cloud },
    ],
  },
  {
    title: "Mobile Development",
    subtitle: "Cross-Platform & Progressive Apps",
    icon: Smartphone,
    accent: "text-indigo-700 bg-indigo-100 border-indigo-200",
    items: [
      { name: "Flutter", icon: Smartphone },
      { name: "Dart", icon: FileCode2 },
      { name: "GetX", icon: Zap },
      { name: "PWA Mobile", icon: Globe },
    ],
  },
  {
    title: "Design & Tools",
    subtitle: "UI/UX Prototyping, Deploy & NetOps",
    icon: Wrench,
    accent: "text-cyan-700 bg-cyan-100 border-cyan-200",
    items: [
      { name: "Figma", icon: Figma },
      { name: "Adobe Photoshop", icon: ImageIcon },
      { name: "Git/GitHub", icon: GitBranch },
      { name: "Vercel/Netlify", icon: Rocket },
      { name: "Cisco Packet Tracer", icon: Network },
    ],
  },
];

const leadershipItems = [
  {
    icon: Users,
    role: "Ketua Divisi (Kadiv) Mobile",
    org: "UKM Programming Teknokrat (PROTEK)",
    desc: "Memimpin divisi mobile development, mentoring ekosistem Flutter/Dart, serta menginisiasi proyek aplikasi kolaboratif.",
    badge: "Leadership",
    color: "text-sky-700 bg-sky-100 border-sky-200",
  },
  {
    icon: ShieldCheck,
    role: "Panitia & Tim Penilai (Juri)",
    org: "Lomba Akademik GEMATIK 2026 FTIK",
    desc: "Terlibat langsung dalam seleksi, kurasi, dan penilaian karya peserta cabang lomba akademik teknologi Universitas Teknokrat Indonesia.",
    badge: "Jury & Committee",
    color: "text-amber-700 bg-amber-100 border-amber-200",
  },
  {
    icon: BookOpen,
    role: "Peserta Aktif Program Developer",
    org: "Dicoding Indonesia",
    desc: "Menempuh pembelajaran terstruktur berstandar industri pada pengembangan Front-End, JavaScript modern, dan arsitektur aplikasi.",
    badge: "Continuous Learning",
    color: "text-emerald-700 bg-emerald-100 border-emerald-200",
  },
];

export default function HomePage() {
  return (
    <div className="relative flex flex-col">
      {/* Background Pemandangan Sky-Blue Anime (Desktop & Mobile terpisah) */}
      <PageBackground
        desktopSrc="/images/backgrounds/home-desktop.jpg"
        mobileSrc="/images/backgrounds/home-mobile.jpg"
        alt="Home Anime Sky Background"
        overlayClassName="bg-gradient-to-b from-sky-100/20 via-sky-100/45 to-sky-50/80"
      />

      {/* 1. Full-Screen Live Video Hero Section */}
      <HeroAnime />

      {/* 2. Section About Me — Bento Grid Sky-Blue Frosted Glass */}
      <section
        id="about-bento"
        className="mx-auto w-full max-w-6xl px-5 sm:px-6 py-10 sm:py-24"
      >
        <div className="mb-5 sm:mb-8 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between rounded-2xl sm:rounded-3xl border border-white/70 bg-white/45 sm:bg-sky-50/75 px-4 py-3 sm:px-6 sm:py-5 backdrop-blur-sm sm:backdrop-blur-xl shadow-md sm:shadow-lg shadow-sky-900/10">
          <div>
            <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
              01 / Overview
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              About Me &amp; Highlights
            </h2>
          </div>
          <Link
            href="/journey"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-sky-700 transition hover:text-sky-900"
          >
            <span>Lihat Spek Juang Lengkap</span>
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
          {/* KARTU 1 (Utama): Foto Profil & Ringkasan Fokus */}
          <div className="lg:col-span-7 flex flex-row items-center sm:items-stretch gap-3.5 sm:gap-6 rounded-2xl sm:rounded-3xl border border-white/70 bg-white/45 sm:bg-sky-50/75 p-3.5 sm:p-8 text-slate-900 backdrop-blur-sm sm:backdrop-blur-xl shadow-md sm:shadow-xl shadow-sky-900/10 transition hover:border-sky-300">
            {/* Foto Profil (Compact di samping teks pada HP agar tidak makan seluruh layar) */}
            <div className="relative h-32 w-24 sm:h-auto sm:w-52 shrink-0 overflow-hidden rounded-xl sm:rounded-2xl border-2 border-white bg-sky-100 shadow-md">
              <Image
                src="/images/Profile.jpg"
                alt="Nuh Andika Haryanto"
                fill
                sizes="(max-width: 640px) 220px, 240px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/85 via-slate-900/30 to-transparent p-3">
                <p className="font-mono text-[10px] font-semibold text-sky-200">
                  Bandar Lampung, ID
                </p>
              </div>
            </div>

            {/* Ringkasan Scannable */}
            <div className="flex flex-1 min-w-0 flex-col justify-between space-y-2.5 sm:space-y-5">
              <div>
                <div className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-100/90 px-2.5 py-0.5 text-[10px] sm:text-xs font-bold text-sky-800">
                  <GraduationCap className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span>S1 TI • 2024 – Present</span>
                </div>

                <h3 className="mt-1.5 sm:mt-3 text-base sm:text-2xl font-extrabold text-slate-900">
                  Nuh Andika Haryanto
                </h3>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-relaxed text-slate-700">
                  Fokus pada{" "}
                  <strong className="text-sky-800">
                    React, Next.js &amp; NestJS
                  </strong>
                  , aplikasi mobile Flutter, serta riset AIoT.
                </p>
              </div>

              {/* 3 Pilar Fokus Singkat */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                <div className="rounded-lg sm:rounded-2xl border border-sky-200/80 bg-white/75 p-1.5 sm:p-3 shadow-sm">
                  <p className="text-[10px] sm:text-xs font-extrabold text-sky-700">
                    Web &amp; API
                  </p>
                  <p className="mt-0.5 text-[9px] sm:text-[11px] font-medium text-slate-600 truncate">
                    React, Next, Nest
                  </p>
                </div>
                <div className="rounded-lg sm:rounded-2xl border border-sky-200/80 bg-white/75 p-1.5 sm:p-3 shadow-sm">
                  <p className="text-[10px] sm:text-xs font-extrabold text-indigo-700">
                    Mobile
                  </p>
                  <p className="mt-0.5 text-[9px] sm:text-[11px] font-medium text-slate-600 truncate">
                    Flutter, Dart
                  </p>
                </div>
                <div className="rounded-lg sm:rounded-2xl border border-sky-200/80 bg-white/75 p-1.5 sm:p-3 shadow-sm">
                  <p className="text-[10px] sm:text-xs font-extrabold text-emerald-700">
                    AIoT &amp; Net
                  </p>
                  <p className="mt-0.5 text-[9px] sm:text-[11px] font-medium text-slate-600 truncate">
                    WebGIS, Cisco
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* KARTU 2: Highlight Prestasi */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-white/70 bg-white/45 sm:bg-sky-50/75 p-3.5 sm:p-8 text-slate-900 backdrop-blur-sm sm:backdrop-blur-xl shadow-md sm:shadow-xl shadow-sky-900/10 transition hover:border-sky-300">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-200 bg-amber-100 text-amber-600">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Highlight Prestasi
                </h3>
                <p className="text-xs font-medium text-slate-600">
                  Kompetisi Nasional &amp; Riset Ilmiah
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3.5">
              <div className="rounded-2xl border border-amber-200/90 bg-white/80 p-4 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                    Juara 1 Nasional
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-slate-500">
                    IST.CO
                  </span>
                </div>
                <h4 className="mt-2 text-sm font-extrabold text-slate-900">
                  UI/UX Design — SigerTrip
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Aplikasi pariwisata cerdas berbasis AI bersama tim UKM
                  Programming Teknokrat (PROTEK).
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-200/90 bg-white/80 p-4 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    Top 6 Finalis KTI
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-slate-500">
                    GEMATIK VI
                  </span>
                </div>
                <h4 className="mt-2 text-sm font-extrabold text-slate-900">
                  GREEN PULSE — Tim PEMBOHONK PUBLIK
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Deteksi dini karhutla lahan gambut berbasis AIoT (XGBoost
                  96,4%), WebGIS, dan Crowdsourcing Transparan.
                </p>
              </div>
            </div>
          </div>

          {/* KARTU 3: Kepemimpinan & Aktivitas */}
          <div className="lg:col-span-12 rounded-2xl sm:rounded-3xl border border-white/70 bg-white/45 sm:bg-sky-50/75 p-3.5 sm:p-8 text-slate-900 backdrop-blur-sm sm:backdrop-blur-xl shadow-md sm:shadow-xl shadow-sky-900/10">
            <div className="mb-6 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-sky-700">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Kepemimpinan &amp; Aktivitas
                </h3>
                <p className="text-xs font-medium text-slate-600">
                  Organisasi kampus, penjurian akademik, &amp; program
                  pengembangan diri
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {leadershipItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.role}
                    className="flex flex-col justify-between rounded-2xl border border-sky-100 bg-white/80 p-5 shadow-sm transition hover:border-sky-300 hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${item.color}`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          {item.badge}
                        </span>
                      </div>
                      <h4 className="mt-4 text-base font-extrabold text-slate-900">
                        {item.role}
                      </h4>
                      <p className="mt-0.5 text-xs font-bold text-sky-700">
                        {item.org}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section Tech Stack & Tools (4 Kartu Sky-Blue Glassmorphism) */}
      <section className="mx-auto w-full max-w-6xl px-5 sm:px-6 pb-12 sm:pb-16">
        <div className="mb-5 sm:mb-8 rounded-2xl sm:rounded-3xl border border-white/70 bg-white/45 sm:bg-sky-50/75 px-4 py-3.5 sm:px-6 sm:py-5 backdrop-blur-sm sm:backdrop-blur-xl shadow-md sm:shadow-lg shadow-sky-900/10">
          <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
            02 / Capabilities
          </p>
          <h2 className="mt-0.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Tech Stack &amp; Tools
          </h2>
          <p className="mt-1 max-w-2xl text-xs sm:text-sm font-medium text-slate-600">
            Fokus pada React &amp; Next.js untuk frontend web, NestJS untuk API
            &amp; backend, Flutter untuk mobile, serta perangkat riset AIoT &amp;
            jaringan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {techCategories.map((category) => {
            const CategoryIcon = category.icon;
            return (
              <div
                key={category.title}
                className="rounded-2xl sm:rounded-3xl border border-white/70 bg-white/45 sm:bg-sky-50/75 p-3.5 sm:p-7 text-slate-900 backdrop-blur-sm sm:backdrop-blur-xl shadow-md sm:shadow-xl shadow-sky-900/10 transition hover:border-sky-300"
              >
                <div className="mb-4 sm:mb-5 flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl sm:rounded-2xl border ${category.accent}`}
                  >
                    <CategoryIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                      {category.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs font-medium text-slate-600">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Tech Pills dengan Ikon & Hover Glow Biru Langit */}
                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech) => {
                    const TechIcon = tech.icon;
                    return (
                      <div
                        key={tech.name}
                        className="group inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border border-sky-200/80 bg-white/85 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-semibold text-slate-800 shadow-sm transition duration-200 hover:border-sky-400 hover:bg-sky-500 hover:text-white hover:shadow-md hover:shadow-sky-500/25"
                      >
                        <TechIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-sky-600 transition group-hover:text-white" />
                        <span>{tech.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
