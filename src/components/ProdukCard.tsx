import Link from "next/link";
import { LEVEL_LABEL } from "@/lib/categories";
import { namaKategori, sampulKategori } from "@/lib/ikon-kategori";
import { diskonPersen, formatRupiah } from "@/lib/utils";

type Props = { id: string; nama: string; kategori: string; level: string; durasi?: string | null; harga: number; hargaCoret?: number | null };

const WARNA = ["bg-brand-500 text-ink-900", "bg-forest-950 text-brand-400", "bg-brand-100 text-ink-900"];

export default function ProdukCard(p: Props) {
  const { kalimat, warna } = sampulKategori(p.kategori);
  const diskon = diskonPersen(p.harga, p.hargaCoret);
  return (
    <article className="card relative flex flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_#5c180966]">
      <div className={`flex h-32 items-end p-6 sm:h-40 ${WARNA[warna]}`}>
        <span lang="en" aria-hidden className="max-w-[11ch] text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em]">{kalimat}</span>
        {diskon && <span className="absolute right-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink-900">Hemat {diskon}%</span>}
      </div>
      <div className="flex flex-1 flex-col p-6 pt-5">
        <p className="text-sm font-semibold text-ink-500">{namaKategori(p.kategori)}</p>
        <h3 className="mb-2 mt-1 text-xl leading-snug"><Link href={`/program/${p.id}`} className="after:absolute after:inset-0">{p.nama}</Link></h3>
        <p className="mb-5 text-[15px] leading-relaxed text-ink-700">{p.durasi && <>{p.durasi.replace(" / ", ", ")}<br /></>}{LEVEL_LABEL[p.level] ?? p.level}</p>
        <div className="mt-auto flex items-center justify-between gap-3">
          <div className="leading-tight">
            {diskon && <s className="block text-sm text-ink-500">{formatRupiah(p.hargaCoret!)}</s>}
            <b className="text-xl font-bold tracking-[-0.02em]">{formatRupiah(p.harga)}</b>
          </div>
          <Link href={`/program/${p.id}/daftar`} className="btn-primary relative z-10 !min-h-[42px] !px-5" aria-label={`Daftar ${p.nama}`}>Daftar</Link>
        </div>
      </div>
    </article>
  );
}
