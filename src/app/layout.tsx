import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundViewToggle from "@/components/BackgroundViewToggle";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Nuh Andika Haryanto | Full-Stack Web & Mobile Developer Portfolio",
  description:
    "Portofolio pribadi Nuh Andika Haryanto — Mahasiswa S1 Teknologi Informasi Universitas Teknokrat Indonesia. Full-Stack Web (React, Next.js, NestJS) & Mobile Developer (Flutter), AIoT Enthusiast, & Network Explorer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${plusJakarta.variable} ${jetbrainsMono.variable} font-sans min-h-screen bg-gradient-to-b from-sky-200 via-sky-100 to-blue-50 text-slate-900 antialiased selection:bg-sky-500/25 selection:text-sky-950`}
      >
        {/* Ambient Sky-Blue Soft Light Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-30 overflow-hidden"
        >
          <div className="absolute -top-32 left-1/4 h-[30rem] w-[30rem] rounded-full bg-sky-300/35 blur-[130px]" />
          <div className="absolute top-1/2 -right-24 h-[26rem] w-[26rem] rounded-full bg-cyan-200/40 blur-[120px]" />
          <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-blue-200/35 blur-[120px]" />
        </div>

        <Navbar />

        <main className="min-h-screen">{children}</main>
        <Footer />
        <BackgroundViewToggle />
      </body>
    </html>
  );
}
