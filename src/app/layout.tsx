import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ToasterProvider from "@/components/ToasterProvider";

const sora = localFont({
  src: [
    { path: "../fonts/sora-400.woff2", weight: "400" },
    { path: "../fonts/sora-500.woff2", weight: "500" },
    { path: "../fonts/sora-600.woff2", weight: "600" },
    { path: "../fonts/sora-700.woff2", weight: "700" },
    { path: "../fonts/sora-800.woff2", weight: "800" },
  ],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: { default: "EnglishKu, kursus bahasa Inggris online dan tatap muka", template: "%s | EnglishKu" },
  description: "Kelas speaking, listening, vocabulary, sampai persiapan TOEFL dan IELTS. Pilih kelas, pilih jadwal, lalu daftar langsung di website.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={sora.variable}>
      <body>
        <ToasterProvider />
        {children}
      </body>
    </html>
  );
}
