"use client";

import { useState } from "react";

/** Pamflet disembunyikan kalau fotonya sudah tidak ada di penyimpanan. */
export default function Pamflet({ src, nama }: { src: string; nama: string }) {
  const [ada, setAda] = useState(true);
  if (!ada) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={(el) => { if (el?.complete && !el.naturalWidth) setAda(false); }} src={src} alt={`Pamflet ${nama}`} onError={() => setAda(false)} className="mt-8 w-full rounded-2xl" />;
}
