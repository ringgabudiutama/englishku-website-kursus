import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Halaman from "@/components/Halaman";
import { Cetak, SegarOtomatis } from "@/components/Bukti";
import TombolCoba from "@/components/TombolCoba";
import { getSession } from "@/lib/auth";
import { METODE, STATUS_DAFTAR } from "@/lib/const";
import { daftarSaya } from "@/lib/pendaftar";
import { prisma } from "@/lib/prisma";
import { formatRupiah, formatTanggal } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Bukti pendaftaran", robots: { index: false } };

const KET: Record<string, [string, string]> = {
  BARU: ["Pendaftaran terkirim", "Admin akan mengecek jadwalmu. Halaman ini berubah sendiri."],
  DITERIMA: ["Kamu diterima di kelas ini", "Tunjukkan bukti ini di pertemuan pertama."],
  DIBATALKAN: ["Pendaftaran dibatalkan", "Kamu bisa memilih kelas atau jadwal lain."],
};

export default async function BuktiPage({ params }: { params: Promise<{ kode: string }> }) {
  const { kode } = await params;
  const s = await getSession();
  // Bukti berisi nama dan nomor HP, jadi hanya terbuka untuk yang mendaftar dan admin asli.
  if (!(await daftarSaya()).includes(kode) && !(s && !s.coba)) notFound();
  const d = await prisma.pendaftaran.findUnique({ where: { kode } });
  if (!d) notFound();

  const [judul, ket] = KET[d.status] ?? KET.BARU;
  const baris = [
    ["Kode", d.kode], ["Nama", d.nama], ["Nomor HP", d.hp], ["Kelas", d.namaKelas], ["Jadwal", d.jadwal],
    ["Cara belajar", METODE[d.metode as keyof typeof METODE] ?? d.metode], ["Tanggal daftar", formatTanggal(d.createdAt)], ["Biaya", formatRupiah(d.harga)],
  ];
  return (
    <Halaman judul={judul} ket={ket}>
      {d.status === "BARU" && <SegarOtomatis />}
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-forest-900 px-6 py-5 text-white sm:px-8"><h2 className="text-lg font-bold">Bukti pendaftaran EnglishKu</h2><span className={`badge ${STATUS_DAFTAR[d.status]?.[1]}`}>{STATUS_DAFTAR[d.status]?.[0]}</span></div>
          <dl className="px-6 py-3 sm:px-8">{baris.map(([a, b]) => <div key={a} className="flex justify-between gap-6 border-b border-[#ece6e4] py-3.5 last:border-0"><dt className="text-ink-500">{a}</dt><dd className="text-right font-semibold">{b}</dd></div>)}</dl>
        </section>
        <aside className="jangan-cetak space-y-4">
          <div className="card space-y-2.5 p-5"><Cetak /><Link href="/cek" className="btn-outline w-full">Semua pendaftaranku</Link><Link href="/program" className="btn-outline w-full">Lihat kelas lain</Link></div>
          <div className="rounded-2xl bg-forest-50 p-5"><p className="font-bold">Lihat dari sisi pengelola</p><p className="mb-4 mt-1 text-[15px] leading-relaxed text-ink-700">Ini tempat kursus contoh. Buka mode coba admin, lalu terima pendaftaranmu sendiri.</p><TombolCoba tujuan="/admin/pendaftar" /></div>
        </aside>
      </div>
    </Halaman>
  );
}
