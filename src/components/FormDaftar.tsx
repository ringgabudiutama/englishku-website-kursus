"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { daftarKelas } from "@/app/actions";
import { JADWAL, METODE } from "@/lib/const";

export default function FormDaftar({ kelas }: { kelas: { id: string; nama: string; durasi: string; harga: string } }) {
  const router = useRouter();
  const [isi, setIsi] = useState({ nama: "", hp: "", tujuan: "", metode: "ONLINE", jadwal: "" });
  const [pesan, setPesan] = useState("");
  const [jalan, mulai] = useTransition();
  const ubah = (e: { target: { name: string; value: string } }) => setIsi({ ...isi, [e.target.name]: e.target.value });

  function kirim(e: React.FormEvent) {
    e.preventDefault();
    setPesan("");
    mulai(async () => {
      const h = await daftarKelas({ ...isi, produkId: kelas.id }).catch(() => ({ ok: false, pesan: "Koneksi terputus. Coba kirim lagi.", kode: undefined }));
      if (h.ok && h.kode) router.push(`/bukti/${h.kode}`);
      else setPesan(h.pesan);
    });
  }

  return (
    <form onSubmit={kirim} noValidate className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="card space-y-7 p-6 sm:p-8">
        <fieldset>
          <legend className="mb-3 text-lg font-bold">Pilih jadwal</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {JADWAL.map((j) => <label key={j} className="pilih"><input type="radio" name="jadwal" value={j} checked={isi.jadwal === j} onChange={ubah} className="h-4 w-4 accent-[#1d3a94]" /> {j}</label>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-lg font-bold">Cara belajar</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.entries(METODE).map(([k, v]) => <label key={k} className="pilih"><input type="radio" name="metode" value={k} checked={isi.metode === k} onChange={ubah} className="h-4 w-4 accent-[#1d3a94]" /> {v}</label>)}
          </div>
        </fieldset>
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-3 text-lg font-bold">Data kamu</legend>
          <label className="label-field">Nama lengkap<input name="nama" autoComplete="name" value={isi.nama} onChange={ubah} className="input-field mt-1.5 font-normal" /></label>
          <label className="label-field">Nomor HP<input name="hp" type="tel" inputMode="tel" autoComplete="tel" placeholder="081234567890" value={isi.hp} onChange={ubah} className="input-field mt-1.5 font-normal" /></label>
          <label className="label-field sm:col-span-2">Tujuan belajar (boleh dikosongkan)<textarea name="tujuan" rows={3} maxLength={300} placeholder="Misalnya untuk wawancara kerja" value={isi.tujuan} onChange={ubah} className="input-field mt-1.5 font-normal" /></label>
        </fieldset>
      </div>
      <aside className="card h-fit p-6 lg:sticky lg:top-28">
        <p className="text-sm text-ink-500">Kelas yang kamu pilih</p>
        <p className="mt-1 text-xl font-bold leading-snug">{kelas.nama}</p>
        <p className="mt-1 text-[15px] text-ink-500">{kelas.durasi}</p>
        <p className="my-5 border-y border-[#e8ecf7] py-4 text-2xl font-extrabold tracking-[-0.03em]">{kelas.harga}</p>
        {pesan && <p role="alert" className="mb-4 rounded-[10px] bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">{pesan}</p>}
        <button disabled={jalan} className="btn-primary w-full !py-3.5">{jalan && <Loader2 size={17} className="animate-spin" />} Kirim pendaftaran</button>
        <p className="mt-3 text-sm leading-relaxed text-ink-500">Belum perlu bayar. Admin mengecek jadwalmu dulu.</p>
      </aside>
    </form>
  );
}
