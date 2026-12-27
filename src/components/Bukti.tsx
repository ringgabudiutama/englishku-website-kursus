"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Printer } from "lucide-react";

export const Cetak = () => <button type="button" onClick={() => window.print()} className="btn-primary w-full"><Printer size={17} /> Cetak atau simpan PDF</button>;

/** Mengambil status terbaru tiap 8 detik selama halaman ini dilihat. */
export function SegarOtomatis() {
  const router = useRouter();
  useEffect(() => {
    const t = setInterval(() => document.visibilityState === "visible" && router.refresh(), 8000);
    return () => clearInterval(t);
  }, [router]);
  return null;
}
