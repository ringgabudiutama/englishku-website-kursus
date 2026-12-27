import { cookies } from "next/headers";
import { getSession } from "@/lib/auth";
import { COOKIE_DAFTAR, COOKIE_UBAH } from "@/lib/const";
import { prisma } from "@/lib/prisma";

const aman = { httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/" };

/** Kode pendaftaran yang dibuat dari browser ini. */
export async function daftarSaya(): Promise<string[]> {
  return ((await cookies()).get(COOKIE_DAFTAR)?.value ?? "").split(",").filter((k) => /^EK-[A-Z0-9]{8}$/.test(k)).slice(0, 20);
}

export async function tandaiDaftar(kode: string) {
  const isi = [kode, ...(await daftarSaya()).filter((k) => k !== kode)].slice(0, 20);
  (await cookies()).set(COOKIE_DAFTAR, isi.join(","), { ...aman, maxAge: 60 * 60 * 24 * 60 });
}

async function ubahan(): Promise<Record<string, string>> {
  try {
    return JSON.parse((await cookies()).get(COOKIE_UBAH)?.value ?? "{}");
  } catch {
    return {};
  }
}

export async function simpanUbahan(id: string, status: string) {
  (await cookies()).set(COOKIE_UBAH, JSON.stringify({ ...(await ubahan()), [id]: status }), { ...aman, maxAge: 60 * 60 * 2 });
}

const contoh = () => {
  const h = (j: number) => new Date(Date.now() - j * 3600_000);
  const b = (n: number, nama: string, namaKelas: string, harga: number, metode: string, jadwal: string, status: string, jam: number, tujuan: string | null) => ({
    id: `contoh-${n}`, kode: `CONTOH-${n}`, produkId: null, namaKelas, harga, metode, jadwal, nama: `${nama} (contoh)`, hp: `08120000000${n}`, tujuan, status, createdAt: h(jam),
  });
  return [
    b(1, "Nadia", "Listening Mastery", 600000, "ONLINE", "Senin dan Rabu, 19.00", "BARU", 1, "Persiapan kuliah di luar negeri"),
    b(2, "Rafi", "TOEFL ITP Preparation", 1250000, "TATAP_MUKA", "Sabtu, 09.00", "BARU", 5, "Butuh skor untuk beasiswa"),
    b(3, "Citra", "Business English Professional", 900000, "ONLINE", "Selasa dan Kamis, 16.00", "DITERIMA", 20, "Sering rapat dengan klien asing"),
    b(4, "Bu Ratna", "Fun English for Kids", 550000, "TATAP_MUKA", "Minggu, 13.00", "DITERIMA", 49, "Untuk anak umur 8 tahun"),
    b(5, "Galih", "Vocabulary Booster", 350000, "ONLINE", "Senin dan Rabu, 19.00", "DIBATALKAN", 80, null),
  ];
};

/** Admin melihat data asli. Mode coba melihat data contoh ditambah pendaftaran dari browsernya sendiri. */
export async function ambilPendaftar() {
  const s = await getSession();
  if (!s) return [];
  if (!s.coba) return prisma.pendaftaran.findMany({ orderBy: { createdAt: "desc" } });
  const [milik, u] = await Promise.all([prisma.pendaftaran.findMany({ where: { kode: { in: await daftarSaya() } } }), ubahan()]);
  return [...milik, ...contoh().map((c) => ({ ...c, status: u[c.id] ?? c.status }))].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}
