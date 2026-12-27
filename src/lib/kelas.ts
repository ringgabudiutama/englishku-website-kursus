import { cache } from "react";
import { prisma } from "@/lib/prisma";

const rapikan = <T extends { nama: string }>(p: T): T => ({ ...p, nama: p.nama.replace(/pronounciation/i, "Pronunciation") });

/** Semua kelas yang terbit. Kelas kembar (nama, durasi, dan harga sama) hanya ditampilkan sekali. */
export const semuaKelas = cache(async () => {
  const rows = await prisma.produk.findMany({ where: { status: "PUBLISH" }, orderBy: [{ populer: "desc" }, { createdAt: "desc" }] });
  const ada = new Set<string>();
  return rows.map(rapikan).filter((p) => {
    const kunci = `${p.nama.toLowerCase()}|${p.durasi}|${p.harga}`;
    return ada.has(kunci) ? false : Boolean(ada.add(kunci));
  });
});

export const satuKelas = cache(async (id: string) => {
  const p = await prisma.produk.findUnique({ where: { id } });
  return p && p.status === "PUBLISH" ? rapikan(p) : null;
});
