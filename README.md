# EnglishKu

![EnglishKu](docs/gambar/sampul.jpg)

Website kursus bahasa Inggris. Pengunjung mengecek level, memilih kelas dan jadwal, lalu mendaftar sampai dapat bukti. Pengelola menerima pendaftar dan mengatur kelas sendiri.

**[Buka websitenya](https://englishcourse-two.vercel.app)**

| | |
| --- | --- |
| **Peran** | Full-stack dan UI/UX |
| **Teknologi** | Next.js 15, TypeScript, Prisma, PostgreSQL, Tailwind CSS |
| **Tahun** | 2026 |

## Yang bisa dilakukan

**Pengunjung**
- Mencari kelas menurut kategori, tingkat, atau kata kunci.
- Mengecek level lewat sembilan soal, lalu melihat kelas yang cocok.
- Mendaftar dengan memilih jadwal dan cara belajar, lalu mendapat bukti pendaftaran.
- Mengecek status pendaftaran dengan kode dan nomor HP.

**Admin**
- Menerima atau membatalkan pendaftar. Bukti milik siswa ikut berubah.
- Menambah, mengubah, dan menerbitkan kelas.
- Melihat ringkasan pendaftar enam bulan terakhir.

**Mau lihat halaman adminnya?** Tekan **Coba sebagai admin** di bagian bawah website. Isinya data contoh, tanpa akun, dan tidak mengubah data asli.

## Menjalankan di laptop

Butuh Node.js dan PostgreSQL.

```bash
npm install
cp .env.example .env   # lalu isi semua nilainya
npx prisma db push
npm run seed
npm run dev
```

Susunan folder dan cara memasangnya online ada di [docs/PANDUAN.md](docs/PANDUAN.md).

## Pembuat

Ringga Budi Utama, mahasiswa D-IV Teknik Informatika Politeknik Negeri Malang.
[Portofolio](https://ringgabudiutama.vercel.app) | [LinkedIn](https://www.linkedin.com/in/ringgabudiutama) | [Email](mailto:ringgabudiutama819@gmail.com)
