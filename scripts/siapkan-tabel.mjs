// Dijalankan setiap build. Menambah tabel baru kalau belum ada, dan melepas logo lama dari pengaturan.
// Data lain tidak pernah diubah atau dihapus.
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const PERINTAH = [
  `CREATE TABLE IF NOT EXISTS "Pendaftaran" (
    "id" TEXT PRIMARY KEY,
    "kode" TEXT NOT NULL,
    "produkId" TEXT,
    "namaKelas" TEXT NOT NULL,
    "harga" INTEGER NOT NULL,
    "metode" TEXT NOT NULL,
    "jadwal" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "hp" TEXT NOT NULL,
    "tujuan" TEXT,
    "status" TEXT NOT NULL DEFAULT 'BARU',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Pendaftaran_kode_key" ON "Pendaftaran" ("kode")`,
  `CREATE INDEX IF NOT EXISTS "Pendaftaran_status_idx" ON "Pendaftaran" ("status")`,
  // Logo lama terlalu kecil untuk menu. Logo yang diunggah lagi lewat Pengaturan tetap dipakai.
  `UPDATE "SiteConfig" SET "logoUrl" = NULL WHERE "logoUrl" LIKE '%dB2VbZGJrSjwTBveqnDsAORRSUVczy.png'`,
];

try {
  for (const p of PERINTAH) await prisma.$executeRawUnsafe(p);
  console.log("Tabel pendaftaran siap.");
} finally {
  await prisma.$disconnect();
}
