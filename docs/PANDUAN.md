# EnglishKu

Website kursus Bahasa Inggris — halaman publik untuk memilih kelas dan mendaftar, serta panel admin untuk mengelola kelas dan pendaftar. Dibangun dengan Next.js 15 (App Router), Prisma, PostgreSQL, dan Vercel Blob.

## Teknologi

Next.js 15, TypeScript, Prisma, PostgreSQL, Tailwind CSS, Recharts, dan Vercel Blob.

## Setup Lokal

```bash
npm install
cp .env.example .env
```

Isi `.env`:
```
DATABASE_URL="postgres://...?sslmode=require"
DATABASE_URL_UNPOOLED="postgres://...?sslmode=require"
AUTH_SECRET="<hasil openssl rand -base64 32>"
BLOB_READ_WRITE_TOKEN=""
```

Lalu:
```bash
npx prisma generate
npx prisma db push
npm run seed
npm run dev
```

Akun admin awal dibuat dari `ADMIN_EMAIL` dan `ADMIN_PASSWORD` di `.env`.

Setiap build juga menjalankan `scripts/siapkan-tabel.mjs`. Skrip ini hanya menambah tabel pendaftaran kalau belum ada, tanpa mengubah data lain.

## Deploy ke Vercel

Langkah sama persis seperti KarirKu:

1. Push ke GitHub, import project di Vercel.
2. Tab **Storage** → buat **Postgres** → connect ke project → env var `DATABASE_URL` & `DATABASE_URL_UNPOOLED` otomatis terisi (skema project ini sudah pakai nama itu, tidak perlu diubah).
3. Tab **Storage** → buat **Blob** → connect ke project → `BLOB_READ_WRITE_TOKEN` otomatis terisi.
4. Set `AUTH_SECRET` manual (generate string acak).
5. Setelah deploy pertama sukses, jalankan migrasi:
   ```bash
   npx prisma db push
   npm run seed
   ```
   (jalankan dari lokal setelah `vercel env pull .env`, atau lewat koneksi DB production langsung)
6. **Penting:** setelah login pertama kali di `/admin/login`, langsung buka **Pengaturan** dan ganti nomor WhatsApp ke nomor asli — nomor default di seed cuma placeholder.

## Struktur Folder

```
prisma/schema.prisma            # schema database
src/lib/                        # prisma client, auth, kategori, utils, siteConfig
src/middleware.ts                # proteksi route /admin (kecuali /admin/login)
src/app/(public pages)/          # landing, program, program/[id]
src/app/admin/login/             # login (tanpa sidebar)
src/app/admin/(panel)/           # dashboard, produk, pengaturan (dengan sidebar admin)
src/components/                  # form, card, sidebar, chart, dll
```
