"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  Facebook,
  MessageCircle,
  ChevronRight,
  Code2,
} from "lucide-react";

const quickLinks = [
  { name: "Beranda", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Spek Juang", href: "/journey" },
  { name: "Hobi", href: "/hobbies" },
];

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

const socialLinks = [
  {
    name: "WhatsApp",
    href: "https://wa.me/6282175424507",
    icon: MessageCircle,
    hoverClass: "hover:border-emerald-400 hover:bg-emerald-500 hover:text-white",
  },
  {
    name: "Email",
    href: "mailto:nuhdika173@gmail.com",
    icon: Mail,
    hoverClass: "hover:border-sky-400 hover:bg-sky-500 hover:text-white",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/nuh-andika-haryanto",
    icon: Linkedin,
    hoverClass: "hover:border-blue-500 hover:bg-blue-600 hover:text-white",
  },
  {
    name: "GitHub",
    href: "https://github.com/andika120226",
    icon: Github,
    hoverClass: "hover:border-slate-700 hover:bg-slate-900 hover:text-white",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/",
    icon: Instagram,
    hoverClass: "hover:border-pink-400 hover:bg-pink-500 hover:text-white",
  },
  {
    name: "TikTok (@lexsenio)",
    href: "https://tiktok.com/@lexsenio",
    icon: TikTokIcon,
    hoverClass: "hover:border-slate-800 hover:bg-slate-900 hover:text-white",
  },
  {
    name: "Facebook",
    href: "https://facebook.com/",
    icon: Facebook,
    hoverClass: "hover:border-blue-500 hover:bg-blue-600 hover:text-white",
  },
];

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="relative z-10 mt-10 border-t border-white/80 bg-sky-50/80 backdrop-blur-xl pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Kolom 1: Profil Singkat & Sosial Media */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25">
                <Code2 className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Nuh Andika Haryanto
                </h3>
                <p className="font-mono text-[11px] font-semibold text-sky-700">
                  S1 Teknologi Informasi • Universitas Teknokrat Indonesia
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-600">
              Full-Stack Web (React, Next.js &amp; NestJS) &amp; Mobile
              Developer (Flutter), AIoT Enthusiast, serta Network Explorer.
              Terbuka untuk kolaborasi proyek, riset, dan kompetisi teknologi.
            </p>

            {/* Deretan Ikon Sosial Media */}
            <div className="pt-2">
              <p className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Terhubung dengan Saya
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-white/90 text-slate-700 shadow-sm transition duration-200 ${social.hoverClass}`}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Kolom 2: Tautan Cepat */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
              Navigasi
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-sky-700"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-sky-500 transition-transform group-hover:translate-x-0.5" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Contact Us (WA, No HP, Email, Lokasi) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-500">
                    WhatsApp / No. HP
                  </p>
                  <a
                    href="https://wa.me/6282175424507"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-slate-800 transition hover:text-emerald-700"
                  >
                    +62 821-7542-4507
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-500">Email</p>
                  <a
                    href="mailto:nuhdika173@gmail.com"
                    className="font-bold text-slate-800 transition hover:text-sky-700 break-all"
                  >
                    nuhdika173@gmail.com
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-500">Domisili</p>
                  <p className="font-bold text-slate-800">
                    Bandar Lampung, Indonesia
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-sky-200/80 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-medium text-slate-500">
            &copy; {new Date().getFullYear()} Nuh Andika Haryanto. All rights
            reserved.
          </p>
          <p className="font-mono text-[11px] font-semibold text-sky-700">
            Built with React, Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
