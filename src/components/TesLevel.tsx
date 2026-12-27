"use client";

import { useState } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import ProdukCard from "@/components/ProdukCard";
import { LEVEL_LABEL } from "@/lib/categories";

type Kelas = React.ComponentProps<typeof ProdukCard>;

/** Tiga soal pertama untuk pemula, tiga berikutnya menengah, tiga terakhir mahir. */
const SOAL: { tanya: string; pilihan: string[]; benar: number }[] = [
  { tanya: "She ___ to school every day.", pilihan: ["go", "goes", "going"], benar: 1 },
  { tanya: "There ___ two books on the table.", pilihan: ["are", "is", "be"], benar: 0 },
  { tanya: "I ___ a movie last night.", pilihan: ["watch", "watching", "watched"], benar: 2 },
  { tanya: "I have lived here ___ 2020.", pilihan: ["since", "for", "from"], benar: 0 },
  { tanya: "If it rains tomorrow, we ___ at home.", pilihan: ["stayed", "will stay", "would stayed"], benar: 1 },
  { tanya: "This cake ___ by my mother yesterday.", pilihan: ["made", "is making", "was made"], benar: 2 },
  { tanya: "If I had known about the meeting, I ___ earlier.", pilihan: ["would come", "would have come", "had come"], benar: 1 },
  { tanya: "Hardly ___ the station when the train left.", pilihan: ["had we reached", "we had reached", "we reached"], benar: 0 },
  { tanya: "She suggested that he ___ a doctor.", pilihan: ["sees", "saw", "see"], benar: 2 },
];

const HASIL: Record<string, string> = {
  PEMULA: "Dasarnya masih perlu dikuatkan. Mulai dari kosakata dan kalimat sehari-hari.",
  MENENGAH: "Dasarmu sudah ada. Sekarang waktunya banyak latihan bicara dan menulis.",
  MAHIR: "Bahasa Inggrismu sudah kuat. Kamu siap untuk persiapan tes atau kelas profesional.",
};

export default function TesLevel({ kelas }: { kelas: Kelas[] }) {
  const [jawab, setJawab] = useState<number[]>([]);
  const no = jawab.length;

  if (no < SOAL.length) {
    const s = SOAL[no];
    return (
      <div className="card mx-auto max-w-2xl p-6 shadow-[0_22px_50px_#0b17401f] sm:p-10">
        <div className="flex items-center justify-between text-sm font-semibold text-ink-500">
          <span aria-live="polite">Soal {no + 1} dari {SOAL.length}</span>
          {no > 0 && <button type="button" onClick={() => setJawab(jawab.slice(0, -1))} className="flex items-center gap-1.5 hover:text-brand-600"><ArrowLeft size={16} /> Soal sebelumnya</button>}
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-forest-50"><div className="h-full rounded-full bg-gradient-to-r from-brand-600 to-sun-400 transition-all" style={{ width: `${((no + 1) / SOAL.length) * 100}%` }} /></div>
        <p lang="en" className="mb-6 mt-8 text-2xl font-bold leading-snug sm:text-[1.7rem]">{s.tanya}</p>
        <div className="grid gap-3">{s.pilihan.map((p, i) => <button key={`${no}-${p}`} type="button" lang="en" onClick={() => setJawab([...jawab, i])} className="pilih text-left !text-base">{p}</button>)}</div>
      </div>
    );
  }

  const benar = jawab.map((j, i) => j === SOAL[i].benar);
  const nilai = benar.filter(Boolean).length;
  const level = nilai >= 7 ? "MAHIR" : nilai >= 4 ? "MENENGAH" : "PEMULA";
  const cocok = [...kelas].filter((k) => k.kategori !== "English for Kids" && (k.level === level || k.level === "SEMUA_LEVEL")).sort((a, b) => Number(b.level === level) - Number(a.level === level)).slice(0, 3);
  return (
    <>
      <section className="card grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-ink-500">Levelmu</p>
          <h2 className="text-5xl font-extrabold tracking-[-0.04em] text-brand-600">{LEVEL_LABEL[level]}</h2>
          <p className="mt-2 font-bold">{nilai} dari {SOAL.length} jawaban benar</p>
          <p className="mt-3 leading-relaxed text-ink-700">{HASIL[level]}</p>
          <button type="button" onClick={() => setJawab([])} className="btn-outline mt-5"><RotateCcw size={16} /> Ulangi tes</button>
        </div>
        <details className="h-fit rounded-2xl bg-forest-50 p-5"><summary className="cursor-pointer font-bold">Lihat pembahasan</summary>
          <ol className="mt-4 space-y-3 text-[15px]">{SOAL.map((s, i) => <li key={s.tanya}><span lang="en">{s.tanya.replace("___", `[${s.pilihan[s.benar]}]`)}</span><span className={`block text-sm font-semibold ${benar[i] ? "text-emerald-800" : "text-brand-700"}`}>{benar[i] ? "Benar" : `Jawabanmu: ${s.pilihan[jawab[i]]}`}</span></li>)}</ol>
        </details>
      </section>
      <h2 className="mb-6 mt-12 text-2xl font-extrabold">Kelas yang cocok untukmu</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{cocok.map((k) => <ProdukCard key={k.id} {...k} />)}</div>
    </>
  );
}
