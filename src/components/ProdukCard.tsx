import Link from "next/link";
import { BarChart3, CalendarDays } from "lucide-react";
import { LEVEL_LABEL } from "@/lib/categories";
import { ikonKategori, namaKategori } from "@/lib/ikon-kategori";
import { diskonPersen, formatRupiah } from "@/lib/utils";

type Props = { id: string; nama: string; kategori: string; level: string; durasi?: string | null; harga: number; hargaCoret?: number | null };

export default function ProdukCard(p: Props) {
  const Ikon = ikonKategori(p.kategori);
  const diskon = diskonPersen(p.harga, p.hargaCoret);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#dde3f3] bg-white shadow-[0_12px_30px_#0b17400f] transition hover:border-forest-500 hover:shadow-card-hover">
      <div className="flex items-center gap-2.5 bg-gradient-to-r from-[#0f2160] to-[#2a47ab] px-5 py-3.5 text-sm font-semibold text-white">
        <Ikon size={18} /> {namaKategori(p.kategori)}
        {diskon && <span className="ml-auto rounded-md bg-sun-400 px-2 py-0.5 text-xs font-bold">Hemat {diskon}%</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold leading-snug text-ink-900">
          <Link href={`/program/${p.id}`} className="after:absolute after:inset-0">{p.nama}</Link>
        </h3>
        <ul className="mb-5 mt-3 space-y-1.5 text-sm text-ink-500">
          {p.durasi && <li className="flex items-center gap-2"><CalendarDays size={16} className="text-brand-600" /> {p.durasi.replace(" / ", ", ")}</li>}
          <li className="flex items-center gap-2"><BarChart3 size={16} className="text-brand-600" /> {LEVEL_LABEL[p.level] ?? p.level}</li>
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#e8ecf7] pt-4">
          <div className="leading-tight">
            {diskon && <s className="block text-xs text-ink-500">{formatRupiah(p.hargaCoret!)}</s>}
            <b className="text-xl font-extrabold tracking-[-0.03em] text-ink-900">{formatRupiah(p.harga)}</b>
          </div>
          <Link href={`/program/${p.id}/daftar`} className="btn-primary relative z-10 !px-4 !py-2.5" aria-label={`Daftar ${p.nama}`}>Daftar</Link>
        </div>
      </div>
    </article>
  );
}
