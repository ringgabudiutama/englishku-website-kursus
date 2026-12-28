"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

type Slide = { foto: string; judul: string; posisi: string };
const JEDA = 7000;

/** Foto latar yang berganti sendiri. Judul dan pencarian (children) tetap diam di tempatnya. */
export default function Sorotan({ slide, children }: { slide: Slide[]; children: React.ReactNode }) {
  const [aktif, setAktif] = useState(0);
  const [jalan, setJalan] = useState(false);

  useEffect(() => setJalan(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (!jalan) return;
    const t = setTimeout(() => setAktif((aktif + 1) % slide.length), JEDA);
    return () => clearTimeout(t);
  }, [aktif, jalan, slide.length]);

  return (
    <section className="hero relative isolate flex flex-col overflow-hidden min-[900px]:min-h-[min(800px,100svh)]">
      <div className="hero-foto absolute inset-x-0 bottom-0 -z-10 h-[400px] min-[900px]:inset-0 min-[900px]:h-auto">
        {slide.map((s, i) => (
          <Image key={s.foto} src={s.foto} alt="" fill priority={i === 0} quality={88} sizes="(min-width: 900px) 100vw, 720px" style={{ objectPosition: s.posisi }} className={`object-cover transition-opacity duration-1000 ${i === aktif ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      <div className="wadah flex flex-1 flex-col items-start justify-center pt-24 min-[900px]:pb-8 min-[900px]:pt-32">{children}</div>
      <div className="wadah flex items-center gap-4 pb-6 pt-[350px] min-[900px]:items-end min-[900px]:gap-6 min-[900px]:pb-7 min-[900px]:pt-0">
        <ul className="grid flex-1 gap-3 min-[900px]:gap-6" style={{ gridTemplateColumns: `repeat(${slide.length}, 1fr)` }}>
          {slide.map((s, i) => (
            <li key={s.foto}>
              <button type="button" onClick={() => setAktif(i)} aria-current={i === aktif} className={`block w-full py-3 text-left text-[15px] leading-snug min-[900px]:min-h-[76px] ${i === aktif ? "font-bold" : "font-medium"}`}>
                <span className="block h-1 overflow-hidden rounded-full bg-forest-950/25 min-[900px]:mb-3">
                  {i === aktif && <i key={`${i}-${jalan}`} className={`block h-full w-full rounded-full bg-forest-950 ${jalan ? "isi" : ""}`} />}
                </span>
                <span className="sr-only min-[900px]:not-sr-only">{s.judul}</span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setJalan(!jalan)} aria-label={jalan ? "Hentikan pergantian foto" : "Jalankan pergantian foto"} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-[1.5px] border-ink-900 bg-white min-[900px]:mb-4">
          {jalan ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
        </button>
      </div>
    </section>
  );
}
