import Image from "next/image";
import Link from "next/link";
import { LEVEL_LABEL } from "@/lib/categories";
import { jenisKelas, namaKategori, WARNA_KELAS } from "@/lib/ikon-kategori";
import { diskonPersen, formatRupiah } from "@/lib/utils";

type Props = { id: string; nama: string; kategori: string; level: string; durasi?: string | null; harga: number; hargaCoret?: number | null };

export default function ProdukCard(p: Props) {
  const { gambar, arti, warna } = jenisKelas(p.kategori);
  const diskon = diskonPersen(p.harga, p.hargaCoret);
  return (
    <article className="card relative flex flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_#5c180966]">
      <div className={`h-48 sm:h-52 ${WARNA_KELAS[warna]}`}>
        <Image src={`/kelas/${gambar}.webp`} alt="" width={760} height={530} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="h-full w-full object-contain" />
        {diskon && <span className="absolute right-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink-900">Hemat {diskon}%</span>}
      </div>
      <div className="flex flex-1 flex-col p-6 pt-5">
        <p className="text-sm text-ink-500"><b className="font-semibold text-ink-900">{namaKategori(p.kategori)}</b>, {arti.charAt(0).toLowerCase() + arti.slice(1)}</p>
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
