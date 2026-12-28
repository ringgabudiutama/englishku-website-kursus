"use client";

import { useActionState } from "react";
import { cariPendaftaran } from "@/app/actions";

export default function FormCek() {
  const [hasil, aksi, jalan] = useActionState(cariPendaftaran, null);
  return (
    <form action={aksi} className="card h-fit space-y-4 p-6">
      <h2 className="!mt-0 text-lg font-bold">Daftar lewat perangkat lain?</h2>
      <label className="label-field">Kode pendaftaran<input name="kode" required placeholder="EK-XXXXXXXX" className="input-field mt-1.5 font-normal uppercase placeholder:normal-case" /></label>
      <label className="label-field">Nomor HP yang dipakai<input name="hp" required type="tel" placeholder="081234567890" className="input-field mt-1.5 font-normal" /></label>
      {hasil && !hasil.ok && <p role="alert" className="rounded-[10px] bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">{hasil.pesan}</p>}
      <button disabled={jalan} className="btn-primary w-full">{jalan ? "Mencari..." : "Cek pendaftaran"}</button>
    </form>
  );
}
