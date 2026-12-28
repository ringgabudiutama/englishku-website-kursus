"use client";

import Link from "next/link";
import { useState } from "react";

const PILIHAN = ["meet", "meeting", "met"];
const BENAR = 1;

/** Satu soal contoh di halaman depan. Jawabannya langsung dibahas. */
export default function SoalCoba() {
  const [pilih, setPilih] = useState<number | null>(null);
  return (
    <div className="flex min-h-[430px] flex-col justify-center rounded-[32px] bg-api p-5 sm:p-10">
      <p className="mb-4 font-semibold text-white">Coba satu soal dulu</p>
      <div className="rounded-3xl bg-white p-6 sm:p-7">
        <p lang="en" className="mb-5 text-xl font-bold leading-snug sm:text-2xl">I&apos;m looking forward to ___ you.</p>
        <div className="grid gap-2.5">
          {PILIHAN.map((p, i) => (
            <button key={p} type="button" lang="en" aria-pressed={pilih === i} onClick={() => setPilih(i)}
              className={`rounded-full border-[1.5px] px-5 py-2.5 text-left font-semibold transition ${pilih === null || (pilih !== i && i !== BENAR) ? "border-[#cfcad3] hover:border-ink-900" : i === BENAR ? "border-emerald-700 bg-emerald-50 text-emerald-900" : "border-brand-600 bg-brand-50 text-brand-700"}`}>{p}</button>
          ))}
        </div>
        <p aria-live="polite" className="mt-4 min-h-[4.5rem] text-[15px] leading-relaxed text-ink-700">
          {pilih === null ? "Pilih satu jawaban." : <>{pilih === BENAR ? "Benar. " : "Belum tepat. "}Setelah <b lang="en">looking forward to</b>, kata kerjanya berakhiran <b lang="en">-ing</b>. <Link href="/tes-level" className="tautan text-ink-900">Lanjut tes level</Link></>}
        </p>
      </div>
    </div>
  );
}
