"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { clearSessionCookie, createSessionCookie, getSession } from "@/lib/auth";
import { COOKIE_UBAH, ID_COBA, JADWAL, METODE, PESAN_COBA, STATUS_DAFTAR } from "@/lib/const";
import { satuKelas } from "@/lib/kelas";
import { daftarSaya, simpanUbahan, tandaiDaftar } from "@/lib/pendaftar";
import { prisma } from "@/lib/prisma";

export type Hasil = { ok: boolean; pesan: string };

const rapiHp = (s: string) => s.replace(/\D/g, "").replace(/^62/, "0");

const schema = z.object({
  produkId: z.string().min(1),
  jadwal: z.enum(JADWAL, { message: "Pilih jadwal dulu." }),
  metode: z.enum(Object.keys(METODE) as [keyof typeof METODE], { message: "Pilih cara belajarnya dulu." }),
  nama: z.string().trim().min(3, "Nama minimal 3 huruf.").max(80, "Nama terlalu panjang."),
  hp: z.string().transform(rapiHp).pipe(z.string().regex(/^08[1-9]\d{6,11}$/, "Nomor HP belum benar. Contoh: 081234567890")),
  tujuan: z.string().trim().max(300, "Tujuan maksimal 300 huruf.").optional(),
});

const HURUF = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const buatKode = () => `EK-${Array.from(randomBytes(8), (b) => HURUF[b % HURUF.length]).join("")}`;

export async function daftarKelas(data: Record<string, string>): Promise<Hasil & { kode?: string }> {
  const p = schema.safeParse(data);
  if (!p.success) return { ok: false, pesan: p.error.issues[0].message };

  const kelas = await satuKelas(p.data.produkId);
  if (!kelas) return { ok: false, pesan: "Kelas ini sudah tidak dibuka." };

  const kode = buatKode();
  await prisma.pendaftaran.create({
    data: { kode, produkId: kelas.id, namaKelas: kelas.nama, harga: kelas.harga, jadwal: p.data.jadwal, metode: p.data.metode, nama: p.data.nama, hp: p.data.hp, tujuan: p.data.tujuan || null },
  });
  await tandaiDaftar(kode);
  revalidatePath("/admin/pendaftar");
  return { ok: true, pesan: "Pendaftaran terkirim.", kode };
}

export async function cariPendaftaran(_prev: Hasil | null, form: FormData): Promise<Hasil> {
  const kode = String(form.get("kode") ?? "").trim().toUpperCase();
  const hp = rapiHp(String(form.get("hp") ?? ""));
  const d = kode ? await prisma.pendaftaran.findUnique({ where: { kode } }) : null;
  if (!d || d.hp !== hp) return { ok: false, pesan: "Tidak ketemu. Cek lagi kode dan nomor HP-nya." };
  await tandaiDaftar(d.kode);
  redirect(`/bukti/${d.kode}`);
}

export async function ubahStatusDaftar(id: string, status: string): Promise<Hasil> {
  const s = await getSession();
  if (!s) redirect("/admin/login");
  if (!(status in STATUS_DAFTAR)) return { ok: false, pesan: "Status tidak dikenal." };

  if (s.coba && id.startsWith("contoh-")) {
    await simpanUbahan(id, status);
  } else {
    if (s.coba && !(await prisma.pendaftaran.count({ where: { id, kode: { in: await daftarSaya() } } }))) return { ok: false, pesan: PESAN_COBA };
    const d = await prisma.pendaftaran.update({ where: { id }, data: { status } });
    revalidatePath(`/bukti/${d.kode}`);
  }
  revalidatePath("/admin", "layout");
  return { ok: true, pesan: "Status pendaftar diubah." };
}

/** Siapa pun boleh melihat halaman admin dengan data contoh, tanpa akun. */
export async function masukCoba(form: FormData) {
  await createSessionCookie({ userId: ID_COBA, name: "Mode coba", email: "Data contoh", coba: true });
  redirect(form.get("tujuan") === "/admin/pendaftar" ? "/admin/pendaftar" : "/admin/dashboard");
}

export async function selesaiCoba() {
  await clearSessionCookie();
  (await cookies()).delete(COOKIE_UBAH);
  redirect("/");
}
