import Image from "next/image";

interface PageBackgroundProps {
  /** Gambar background untuk tampilan Desktop (landscape) */
  desktopSrc: string;
  /**
   * Gambar background khusus untuk tampilan Mobile (portrait).
   * Jika belum diset, otomatis memakai desktopSrc dengan object-cover yang aman (tanpa bug zoom bg-fixed).
   * Nantinya cukup ganti dengan path gambar mobile (misal: /images/backgrounds/projects-mobile.jpg).
   */
  mobileSrc?: string;
  alt?: string;
  /** Kelas overlay gradien biru langit agar teks tetap kontras dan nyaman dibaca */
  overlayClassName?: string;
}

export default function PageBackground({
  desktopSrc,
  mobileSrc,
  alt = "Anime Scenic Background",
  overlayClassName = "bg-gradient-to-b from-sky-100/35 via-sky-50/25 to-sky-100/75",
}: PageBackgroundProps) {
  const effectiveMobileSrc = mobileSrc || desktopSrc;

  return (
    <div
      data-page-bg="true"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 h-[100dvh] w-full overflow-hidden"
    >
      {/* Desktop Background Layer */}
      <div className="relative hidden md:block h-full w-full">
        <Image
          src={desktopSrc}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Mobile Background Layer (Dedicated slot agar gambar portrait mobile tidak ter-zoom) */}
      <div className="relative block md:hidden h-full w-full">
        <Image
          src={effectiveMobileSrc}
          alt={`${alt} (Mobile)`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Soft Sky-Blue Daylight Overlay */}
      <div
        data-bg-overlay="true"
        className={`absolute inset-0 transition-opacity duration-300 ${overlayClassName}`}
      />
    </div>
  );
}
