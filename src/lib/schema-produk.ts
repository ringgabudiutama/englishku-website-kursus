import { z } from "zod";

export const schemaProduk = z.object({
  kategori: z.string().min(2),
  nama: z.string().min(3, "Nama kelas minimal 3 huruf"),
  deskripsi: z.string().min(10, "Deskripsi minimal 10 huruf"),
  fitur: z.string().min(3, "Isi yang didapat siswa"),
  level: z.enum(["PEMULA", "MENENGAH", "MAHIR", "SEMUA_LEVEL"]),
  durasi: z.string().optional().or(z.literal("")),
  harga: z.number().int().nonnegative(),
  hargaCoret: z.number().int().nonnegative().optional().nullable(),
  pamfletUrl: z.string().optional().or(z.literal("")),
  populer: z.boolean().optional(),
  status: z.enum(["DRAFT", "PUBLISH"]),
});
