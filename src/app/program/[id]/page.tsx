import type { Metadata } from "next";
import Image from "next/image";
import { jenisKelas, WARNA_KELAS } from "@/lib/ikon-kategori";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BarChart3, CalendarDays, Check, MessageCircle, MonitorPlay } from "lucide-react";
import Halaman from "@/components/Halaman";
import Pamflet from "@/components/Pamflet";
import ProdukCard from "@/components/ProdukCard";
import { LEVEL_LABEL } from "@/lib/categories";
import { JADWAL } from "@/lib/const";
import { satuKelas, semuaKelas } from "@/lib/kelas";
import { prisma } from "@/lib/prisma";
import { getSiteConfig } from "@/lib/siteConfig";
import { fiturList, formatRupiah, waLink } from "@/lib/utils";

export const dynamic = "force-dynamic";

type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  return { title: (await satuKelas((await params).id))?.nama ?? "Kelas tidak ditemukan" };
}

export default async function DetailKelas({ params }: P) {
  const k = await satuKelas((await params).id);
  if (!k) notFound();
  prisma.produk.update({ where: { id: k.id }, data: { views: { increment: 1 } } }).catch(() => {});

  const [config, semua] = await Promise.all([getSiteConfig(), semuaKelas()]);
  const lain = semua.filter((p) => p.id !== k.id && p.nama !== k.nama).sort((a, b) => Number(b.kategori === k.kategori) - Number(a.kategori === k.kategori)).slice(0, 3);
  const jenis = jenisKelas(k.kategori);
  const info = [
    { ikon: CalendarDays, isi: k.durasi?.replace(" / ", ", ") },
    { ikon: BarChart3, isi: `Level ${LEVEL_LABEL[k.level].toLowerCase().replace("semua level", "bebas")}` },
    { ikon: MonitorPlay, isi: "Online atau tatap muka" },
  ].filter((i) => i.isi);

  return (
    <Halaman judul={k.nama} ket={k.kategori}>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="card overflow-hidden">
          <div className={`grid items-center gap-4 p-6 sm:grid-cols-2 sm:p-8 ${WARNA_KELAS[jenis.warna]}`}>
            <Image src={`/kelas/${jenis.gambar}.webp`} alt="" width={760} height={530} priority sizes="(min-width: 640px) 380px, 90vw" className="w-full" />
            <div>
              <h2 className="text-lg font-bold">Contoh yang dipelajari</h2>
              <dl className="mt-3 space-y-2">{jenis.contoh.map(([en, id]) => <div key={en} className="rounded-[14px] bg-white px-4 py-2.5"><dt lang="en" className="font-semibold">{en}</dt><dd className="text-sm text-ink-700">{id}</dd></div>)}</dl>
            </div>
          </div>
          <div className="p-6 sm:p-8">
          <h2 className="text-xl font-bold">Tentang kelas ini</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-700">{k.deskripsi}</p>
          <h2 className="mt-8 text-xl font-bold">Yang kamu dapat</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {fiturList(k.fitur).map((f) => <li key={f} className="flex gap-2.5 text-[15px] text-ink-700"><Check size={19} className="mt-0.5 shrink-0 text-brand-600" /> {f}</li>)}
          </ul>
          <h2 className="mt-8 text-xl font-bold">Jadwal yang bisa dipilih</h2>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">{JADWAL.map((j) => <li key={j} className="rounded-[10px] bg-forest-50 px-4 py-3 text-sm font-semibold text-forest-800">{j}</li>)}</ul>
          {k.pamfletUrl && <Pamflet src={k.pamfletUrl} nama={k.nama} />}
          </div>
        </div>
        <aside className="card h-fit p-6 lg:sticky lg:top-28">
          {k.hargaCoret && k.hargaCoret > k.harga && <s className="text-ink-500">{formatRupiah(k.hargaCoret)}</s>}
          <p className="text-3xl font-extrabold tracking-[-0.04em]">{formatRupiah(k.harga)}</p>
          <ul className="my-5 space-y-2.5 text-[15px] text-ink-700">{info.map(({ ikon: Ikon, isi }) => <li key={isi} className="flex items-center gap-2.5"><Ikon size={18} className="text-brand-600" /> {isi}</li>)}</ul>
          <Link href={`/program/${k.id}/daftar`} className="btn-primary w-full !py-3.5">Daftar kelas ini</Link>
          <a href={waLink(config.whatsappAdmin, `Halo, saya mau tanya soal kelas ${k.nama}.`)} target="_blank" rel="noreferrer" className="btn-outline mt-2.5 w-full"><MessageCircle size={17} /> Tanya dulu</a>
        </aside>
      </div>
      {lain.length > 0 && (
        <section className="mt-14"><h2 className="mb-6 text-2xl font-extrabold">Kelas lain</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{lain.map((p) => <ProdukCard key={p.id} {...p} />)}</div></section>
      )}
    </Halaman>
  );
}
