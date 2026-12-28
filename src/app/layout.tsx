import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ToasterProvider from "@/components/ToasterProvider";

const poppins = localFont({
  src: [
    { path: "../fonts/poppins-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/poppins-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/poppins-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/poppins-latin-700-normal.woff2", weight: "700" },
    { path: "../fonts/poppins-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: { default: "EnglishKu, kursus bahasa Inggris online dan tatap muka", template: "%s | EnglishKu" },
  description: "Kelas speaking, listening, vocabulary, sampai persiapan TOEFL dan IELTS. Pilih kelas, pilih jadwal, lalu daftar langsung di website.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={poppins.variable}>
      <body>
        <ToasterProvider />
        {children}
      </body>
    </html>
  );
}
