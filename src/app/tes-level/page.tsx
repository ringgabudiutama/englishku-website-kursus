import type { Metadata } from "next";
import Halaman from "@/components/Halaman";
import TesLevel from "@/components/TesLevel";
import { semuaKelas } from "@/lib/kelas";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tes level" };

export default async function TesLevelPage() {
  const kelas = (await semuaKelas()).map(({ id, nama, kategori, level, durasi, harga, hargaCoret }) => ({ id, nama, kategori, level, durasi, harga, hargaCoret }));
  return (
    <Halaman judul="Cek levelmu" ket="Sembilan soal singkat. Hasilnya langsung keluar, lengkap dengan kelas yang cocok.">
      <TesLevel kelas={kelas} />
    </Halaman>
  );
}
