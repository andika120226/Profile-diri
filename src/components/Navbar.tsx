"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  FolderKanban,
  Compass,
  Palette,
} from "lucide-react";

const navItems = [
  { name: "Beranda", href: "/", icon: Home },
  { name: "Projects", href: "/projects", icon: FolderKanban },
  { name: "Spek Juang", href: "/journey", icon: Compass },
  { name: "Hobi", href: "/hobbies", icon: Palette },
];

export default function Navbar() {
  const pathname = usePathname();

  // Jangan tampilkan navigasi publik saat berada di rute tersembunyi /admin
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const checkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* ================================================================
          DESKTOP MODE (md:flex): Sky-Blue Frosted Glass Top Header
         ================================================================ */}
      <header className="hidden md:flex fixed top-0 left-0 right-0 z-50 w-full border-b border-white/70 bg-sky-50/70 backdrop-blur-xl shadow-sm shadow-sky-900/5">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          {/* Brand Identity */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-slate-900"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-500 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky-600" />
            </span>
            <span className="text-base font-extrabold tracking-wider text-slate-900 transition group-hover:text-sky-600">
              NUH ANDIKA H.
            </span>
            <span className="rounded-full border border-sky-200 bg-sky-100/80 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky-800">
              TECNOLOGY INFORMATION
            </span>
          </Link>

          {/* Horizontal Navigation Links */}
          <nav aria-label="Navigasi Desktop" className="flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = checkActive(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-slate-700 hover:text-sky-700"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-active"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 shadow-md shadow-sky-500/30"
                    />
                  )}
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Spacer kanan agar nav links tetap seimbang di tengah */}
          <div className="hidden lg:block w-28" aria-hidden="true" />
        </div>
      </header>

      {/* ================================================================
          MOBILE MODE (flex md:hidden): Sky-Blue Floating Capsule Dock
         ================================================================ */}
      <div className="flex md:hidden fixed bottom-4 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-sm -translate-x-1/2 justify-center">
        <nav
          aria-label="Navigasi Mobile"
          className="flex w-full items-center justify-between gap-1 rounded-full border border-white/85 bg-sky-50/85 px-2 py-1.5 backdrop-blur-xl shadow-xl shadow-sky-950/15"
        >
          {navItems.map((item) => {
            const isActive = checkActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-2 text-[10px] font-bold transition-colors ${
                  isActive ? "text-white" : "text-slate-600 hover:text-sky-700"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-active"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 shadow-md shadow-sky-500/30"
                  />
                )}
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
