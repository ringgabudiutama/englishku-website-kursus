import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import Halaman from "@/components/Halaman";
import ProdukCard from "@/components/ProdukCard";
import { KATEGORI_PRODUK, LEVEL_LABEL } from "@/lib/categories";
import { namaKategori } from "@/lib/ikon-kategori";
import { semuaKelas } from "@/lib/kelas";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Program kursus" };

export default async function ProgramPage({ searchParams }: { searchParams: Promise<{ q?: string; kategori?: string; level?: string }> }) {
  const sp = await searchParams;
  const semua = await semuaKelas();
  const q = (sp.q ?? "").trim().toLowerCase();
  const kelas = semua.filter((k) => (!q || `${k.nama} ${k.kategori} ${k.deskripsi}`.toLowerCase().includes(q)) && (!sp.kategori || k.kategori === sp.kategori) && (!sp.level || k.level === sp.level || k.level === "SEMUA_LEVEL"));
  const kategori = KATEGORI_PRODUK.filter((k) => semua.some((p) => p.kategori === k));

  return (
    <Halaman judul="Program kursus" ket="Pilih kelas yang cocok, tentukan jadwal, lalu daftar langsung di sini.">
      <form className="card grid gap-3 p-4 shadow-[0_22px_50px_#0b17401f] sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto]">
        <label className="relative sm:col-span-2 lg:col-span-1">
          <span className="sr-only">Cari kelas</span>
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500" />
          <input name="q" defaultValue={sp.q} placeholder="Cari kelas, misalnya TOEFL" className="input-field !pl-10" />
        </label>
        <select name="kategori" aria-label="Kategori" defaultValue={sp.kategori ?? ""} className="input-field lg:w-52">
          <option value="">Semua kategori</option>
          {kategori.map((k) => <option key={k} value={k}>{namaKategori(k)}</option>)}
        </select>
        <select name="level" aria-label="Level" defaultValue={sp.level ?? ""} className="input-field lg:w-44">
          <option value="">Semua level</option>
          {Object.entries(LEVEL_LABEL).filter(([k]) => k !== "SEMUA_LEVEL").map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <button className="btn-primary sm:col-span-2 lg:col-span-1">Cari kelas</button>
      </form>

      <p className="mb-5 mt-8 text-[15px] text-ink-500">{kelas.length} kelas ditemukan{(q || sp.kategori || sp.level) && <> <Link href="/program" className="ml-2 font-bold text-brand-600 hover:underline">Lihat semua</Link></>}</p>
      {kelas.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{kelas.map((k) => <ProdukCard key={k.id} {...k} />)}</div>
      ) : (
        <div className="card p-10 text-center"><p className="font-bold">Belum ada kelas yang cocok</p><p className="mt-1 text-ink-500">Coba kata lain atau pilih semua kategori.</p></div>
      )}
    </Halaman>
  );
}
