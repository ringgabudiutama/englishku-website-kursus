"use client";

import { useState, useTransition } from "react";
import toast from "react-hot-toast";
import { Check, MessageCircle, RotateCcw, X } from "lucide-react";
import { ubahStatusDaftar } from "@/app/actions";
import { METODE, STATUS_DAFTAR } from "@/lib/const";
import { waLink } from "@/lib/utils";

type D = { id: string; kode: string; nama: string; hp: string; namaKelas: string; harga: string; jadwal: string; metode: string; tujuan: string | null; status: string; createdAt: string };

export default function DaftarPendaftar({ data }: { data: D[] }) {
  const [tab, setTab] = useState("");
  const [jalan, mulai] = useTransition();
  const ubah = (id: string, status: string) =>
    mulai(async () => {
      const h = await ubahStatusDaftar(id, status);
      if (h.ok) toast.success(h.pesan);
      else toast.error(h.pesan);
    });
  const tampil = data.filter((d) => !tab || d.status === tab);

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        {[["", "Semua"], ...Object.entries(STATUS_DAFTAR).map(([k, v]) => [k, v[0]])].map(([k, v]) => (
          <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`rounded-lg px-4 py-2 text-sm font-semibold ${tab === k ? "bg-forest-900 text-white" : "bg-white text-ink-700 hover:bg-forest-50"}`}>{v} ({data.filter((d) => !k || d.status === k).length})</button>
        ))}
      </div>
      {tampil.length === 0 && <p className="card p-8 text-center text-ink-500">Belum ada pendaftar di bagian ini.</p>}
      <ul className="space-y-4">
        {tampil.map((d) => (
          <li key={d.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><p className="flex flex-wrap items-center gap-2.5 text-lg font-bold">{d.nama} <span className={`badge ${STATUS_DAFTAR[d.status]?.[1]}`}>{STATUS_DAFTAR[d.status]?.[0]}</span></p><p className="text-sm text-ink-500">{d.kode}, {d.hp}, {d.createdAt.toLowerCase()}</p></div>
              <p className="font-extrabold">{d.harga}</p>
            </div>
            <p className="mt-3 text-[15px]"><b>{d.namaKelas}</b><br />{d.jadwal}, {METODE[d.metode as keyof typeof METODE]?.toLowerCase()}</p>
            {d.tujuan && <p className="mt-2 rounded-[10px] bg-forest-50 px-4 py-2.5 text-sm text-ink-700">{d.tujuan}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              {d.status !== "DITERIMA" && <button disabled={jalan} onClick={() => ubah(d.id, "DITERIMA")} className="btn-primary !px-4 !py-2.5"><Check size={16} /> Terima</button>}
              {d.status !== "DIBATALKAN" && <button disabled={jalan} onClick={() => ubah(d.id, "DIBATALKAN")} className="btn-outline !px-4 !py-2.5"><X size={16} /> Batalkan</button>}
              {d.status !== "BARU" && <button disabled={jalan} onClick={() => ubah(d.id, "BARU")} className="btn-outline !px-4 !py-2.5"><RotateCcw size={16} /> Kembalikan ke menunggu</button>}
              {!d.id.startsWith("contoh-") && <a href={waLink(d.hp, `Halo ${d.nama}, pendaftaran kelas ${d.namaKelas} (${d.kode}) sudah kami terima.`)} target="_blank" rel="noreferrer" className="btn-outline !px-4 !py-2.5"><MessageCircle size={16} /> Hubungi</a>}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
