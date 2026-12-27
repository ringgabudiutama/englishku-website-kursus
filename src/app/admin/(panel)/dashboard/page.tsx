import Link from "next/link";
import { ambilPendaftar } from "@/lib/pendaftar";
import { STATUS_DAFTAR } from "@/lib/const";
import { prisma } from "@/lib/prisma";
import StatCard from "@/components/StatCard";
import ProdukTrendChart, { type TrendPoint } from "@/components/charts/ProdukTrendChart";
import PublishGauge from "@/components/charts/PublishGauge";
import { ArrowRight, Eye, Hourglass, ListChecks, UserCheck } from "lucide-react";
import { formatRelatif } from "@/lib/utils";

export const dynamic = "force-dynamic";

const BULAN_LABEL = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export default async function AdminDashboardPage() {
  const [total, publish, agg, pendaftar] = await Promise.all([
    prisma.produk.count(),
    prisma.produk.count({ where: { status: "PUBLISH" } }),
    prisma.produk.aggregate({ _sum: { views: true } }),
    ambilPendaftar(),
  ]);

  const now = new Date();
  const trend: TrendPoint[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const count = pendaftar.filter((p) => {
      const c = new Date(p.createdAt);
      return c.getFullYear() === d.getFullYear() && c.getMonth() === d.getMonth();
    }).length;
    trend.push({ bulan: BULAN_LABEL[d.getMonth()], total: count });
  }

  const persenPublish = total > 0 ? (publish / total) * 100 : 0;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-forest-950">Ringkasan</h1>
          <p className="mt-1 text-sm text-ink-500">Pendaftar dan kelas hari ini</p>
        </div>
        <Link href="/admin/produk/tambah" className="btn-primary hidden sm:inline-flex">
          Tambah kelas
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Hourglass} label="Menunggu diterima" value={pendaftar.filter((d) => d.status === "BARU").length} tone="sun" />
        <StatCard icon={UserCheck} label="Siswa diterima" value={pendaftar.filter((d) => d.status === "DITERIMA").length} tone="forest" />
        <StatCard icon={ListChecks} label="Kelas terbit" value={publish} tone="brand" />
        <StatCard icon={Eye} label="Kelas dilihat" value={agg._sum.views ?? 0} tone="brand" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <h2 className="font-display text-base font-bold text-forest-950">Pendaftar 6 bulan terakhir</h2>
          <p className="mt-0.5 text-xs text-ink-500">Jumlah pendaftar tiap bulan</p>
          <div className="mt-3">
            <ProdukTrendChart data={trend} />
          </div>
        </div>
        <div className="card flex flex-col items-center justify-center p-5">
          <h2 className="self-start font-display text-base font-bold text-forest-950">Kelas yang tampil</h2>
          <p className="self-start mt-0.5 text-xs text-ink-500">Bagian kelas yang sudah terbit</p>
          <div className="mt-2">
            <PublishGauge percent={persenPublish} label={`${publish} dari ${total} kelas terbit`} />
          </div>
        </div>
      </div>

      <div className="card mt-6 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-forest-950">Pendaftar terbaru</h2>
          <Link href="/admin/pendaftar" className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">Lihat semua <ArrowRight size={14} /></Link>
        </div>
        {pendaftar.length === 0 && <p className="py-6 text-center text-sm text-ink-500">Belum ada pendaftar.</p>}
        <ul className="divide-y divide-ink-100">
          {pendaftar.slice(0, 5).map((d) => (
            <li key={d.id} className="flex items-center justify-between gap-3 py-3.5">
              <div><p className="text-sm font-semibold">{d.nama}</p><p className="mt-0.5 text-xs text-ink-500">{d.namaKelas}, {formatRelatif(d.createdAt).toLowerCase()}</p></div>
              <span className={`badge shrink-0 ${STATUS_DAFTAR[d.status]?.[1]}`}>{STATUS_DAFTAR[d.status]?.[0]}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
