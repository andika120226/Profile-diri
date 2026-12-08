"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function BackgroundViewToggle() {
  const pathname = usePathname();
  const [isBgOnly, setIsBgOnly] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isBgOnly) {
      root.classList.add("view-bg-only");
    } else {
      root.classList.remove("view-bg-only");
    }
    return () => {
      root.classList.remove("view-bg-only");
    };
  }, [isBgOnly]);

  // Reset saat berpindah halaman atau saat di /admin
  useEffect(() => {
    setIsBgOnly(false);
  }, [pathname]);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <button
      type="button"
      data-bg-toggle="true"
      onClick={() => setIsBgOnly((prev) => !prev)}
      aria-pressed={isBgOnly}
      title={
        isBgOnly
          ? "Tampilkan kembali konten halaman"
          : "Lihat keseluruhan gambar background"
      }
      className={`fixed bottom-24 right-4 md:bottom-6 md:right-6 z-50 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold shadow-xl backdrop-blur-xl transition-all duration-200 ${
        isBgOnly
          ? "border-sky-400 bg-sky-600/90 text-white shadow-sky-500/30 hover:bg-sky-500"
          : "border-white/80 bg-sky-50/85 text-slate-800 shadow-sky-950/15 hover:border-sky-400 hover:bg-white"
      }`}
    >
      {isBgOnly ? (
        <>
          <EyeOff className="h-4 w-4 shrink-0" />
          <span>Tampilkan Konten</span>
        </>
      ) : (
        <>
          <Eye className="h-4 w-4 shrink-0 text-sky-600" />
          <span>Lihat Background</span>
        </>
      )}
    </button>
  );
}
