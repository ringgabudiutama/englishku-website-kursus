import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import FormCek from "@/components/FormCek";
import Halaman from "@/components/Halaman";
import { STATUS_DAFTAR } from "@/lib/const";
import { daftarSaya } from "@/lib/pendaftar";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Cek pendaftaran" };

export default async function CekPage() {
  const milik = await prisma.pendaftaran.findMany({ where: { kode: { in: await daftarSaya() } }, orderBy: { createdAt: "desc" } });
  return (
    <Halaman judul="Cek pendaftaran" ket="Lihat apakah pendaftaranmu sudah diterima admin.">
      <div className="grid gap-6 lg:grid-cols-2">
        <FormCek />
        <section className="card h-fit p-6">
          <h2 className="text-lg font-bold">Pendaftaran dari perangkat ini</h2>
          {milik.length ? (
            <ul className="mt-3">{milik.map((d) => (
              <li key={d.id} className="border-b border-[#e8ecf7] last:border-0">
                <Link href={`/bukti/${d.kode}`} className="flex items-center gap-3 py-4 hover:text-brand-600"><span className="mr-auto"><b className="block">{d.namaKelas}</b><span className="text-sm text-ink-500">{d.jadwal}</span></span><span className={`badge shrink-0 ${STATUS_DAFTAR[d.status]?.[1]}`}>{STATUS_DAFTAR[d.status]?.[0]}</span><ChevronRight size={17} /></Link>
              </li>))}</ul>
          ) : (
            <><p className="mt-2 text-ink-500">Belum ada. Pilih kelas dulu, daftarnya kurang dari satu menit.</p><Link href="/program" className="btn-outline mt-4">Lihat program</Link></>
          )}
        </section>
      </div>
    </Halaman>
  );
}
