import Image from "next/image";
import Link from "next/link";
import { Award, MessageCircle, MessagesSquare, Search, Users } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProdukCard from "@/components/ProdukCard";
import SoalCoba from "@/components/SoalCoba";
import Sorotan from "@/components/Sorotan";
import { semuaKelas } from "@/lib/kelas";
import { getSiteConfig } from "@/lib/siteConfig";
import { waLink } from "@/lib/utils";

export const dynamic = "force-dynamic";

const SLIDE = [
  { foto: "/foto/mentor.jpg", judul: "Kelas dimulai dari ngobrol", posisi: "78% 0%" },
  { foto: "/foto/belajar.jpg", judul: "Semua kebagian waktu bicara", posisi: "70% 40%" },
  { foto: "/foto/diskusi.jpg", judul: "Siap tes TOEFL, IELTS, dan wawancara", posisi: "78% 40%" },
];

const UNGGUL = [
  { ikon: Users, judul: "Kelas kecil", isi: "Semua siswa kebagian waktu bicara di setiap pertemuan." },
  { ikon: MessagesSquare, judul: "Latihan dulu, teori belakangan", isi: "Kelas dibuka dengan ngobrol, lalu dibahas bagian yang masih salah." },
  { ikon: Award, judul: "Sertifikat di akhir program", isi: "Diberikan setelah kamu menyelesaikan kursus." },
];

const LANGKAH = [
  { judul: "Cek levelmu", isi: "Jawab sembilan soal singkat. Hasilnya langsung keluar bersama kelas yang cocok." },
  { judul: "Pilih kelas dan jadwal", isi: "Tentukan hari, jam, dan cara belajarnya: online atau tatap muka." },
  { judul: "Simpan buktinya", isi: "Bukti pendaftaran langsung jadi. Statusnya berubah sendiri begitu admin menerimamu." },
];

const TANYA = [
  { tanya: "Apa harus bayar saat mendaftar?", jawab: "Belum. Admin mengecek jadwalmu dulu, lalu menghubungimu lewat WhatsApp." },
  { tanya: "Saya belum tahu level saya. Harus pilih kelas apa?", jawab: "Kerjakan tes level dulu. Setelah sembilan soal, kamu langsung melihat kelas yang cocok." },
  { tanya: "Bisa belajar dari rumah?", jawab: "Bisa. Saat mendaftar, kamu memilih sendiri mau online atau tatap muka." },
  { tanya: "Bagaimana tahu pendaftaran saya sudah diterima?", jawab: "Buka halaman Cek pendaftaran, lalu masukkan kode pendaftaran dan nomor HP yang kamu pakai." },
];

export default async function Beranda() {
  const [config, kelas] = await Promise.all([getSiteConfig(), semuaKelas()]);
  return (
    <>
      <Navbar gelap />
      <Sorotan slide={SLIDE}>
        <h1 className="max-w-[38rem] text-[2.35rem] leading-[1.1] tracking-[-0.035em] sm:text-5xl lg:text-[3.75rem]">Belajar bahasa Inggris jadi lebih percaya diri</h1>
        <p className="mb-5 mt-5 max-w-[33rem] font-medium leading-relaxed sm:text-lg">Kelas speaking, listening, vocabulary, sampai persiapan TOEFL dan IELTS. Bisa online atau tatap muka.</p>
        <form action="/program" className="cari mb-5 w-full max-w-[35rem] shadow-[0_14px_34px_-14px_#5c1809aa]">
          <Search size={20} className="absolute left-5 text-ink-900" />
          <input name="q" className="text-ink-900" aria-label="Cari kelas" placeholder="Cari kelas, misalnya TOEFL" />
          <button className="btn-primary">Cari</button>
        </form>
        <Link href="/tes-level" className="font-semibold underline decoration-2 underline-offset-[5px] hover:decoration-[3px]">Belum tahu levelmu? Coba tes 2 menit</Link>
      </Sorotan>

      <section className="wadah py-16 lg:py-24">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="judul">Kelas yang sedang dibuka</h2>
          <Link href="/program" className="tautan">Lihat semua {kelas.length} kelas</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{kelas.slice(0, 6).map((k) => <ProdukCard key={k.id} {...k} />)}</div>
      </section>

      <section id="cara-belajar" className="bg-brand-50 py-16 lg:py-24">
        <div className="wadah grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <SoalCoba />
          <div>
            <h2 className="judul">Banyak latihan, langsung dibahas</h2>
            <ul className="mt-7">
              {UNGGUL.map(({ ikon: Ikon, judul, isi }) => (
                <li key={judul} className="flex gap-4 border-t-[1.5px] border-brand-100 py-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-brand-500"><Ikon size={24} /></span>
                  <div><h3 className="text-lg font-semibold">{judul}</h3><p className="mt-0.5 leading-relaxed text-ink-700">{isi}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="cara-daftar" className="wadah py-16 lg:py-24">
        <h2 className="judul mb-8">Cara daftarnya</h2>
        <ol className="grid gap-6 lg:grid-cols-3">
          {LANGKAH.map((l, i) => (
            <li key={l.judul} className="card p-7">
              <span className="mb-5 grid h-11 w-11 place-items-center rounded-full bg-brand-500 font-extrabold">{i + 1}</span>
              <h3 className="text-lg font-semibold">{l.judul}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-700">{l.isi}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-brand-50 py-16 lg:py-24">
        <div className="wadah grid gap-6 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
          <h2 className="judul">Pertanyaan umum</h2>
          <div className="space-y-3">
            {TANYA.map((t) => (
              <details key={t.tanya} className="card group !rounded-[18px]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[18px] px-5 py-4 font-semibold sm:px-6 [&::-webkit-details-marker]:hidden">{t.tanya}<span aria-hidden className="text-2xl font-medium leading-none transition group-open:rotate-45">+</span></summary>
                <p className="px-5 pb-5 leading-relaxed text-ink-700 sm:px-6">{t.jawab}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="wadah py-16 lg:py-24">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-api p-7 text-white sm:p-14 lg:p-[72px]">
          <Image src="/foto/diskusi.jpg" alt="" fill sizes="(min-width: 1200px) 1160px, 100vw" className="-z-20 object-cover object-[60%_35%]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#db3a18_30%,#db3a18e0_55%,#db3a181f)]" />
          <div className="max-w-[27rem]">
            <h2 className="judul">Masih bingung pilih kelas?</h2>
            <p className="mb-6 mt-3 font-medium leading-relaxed">Mulai dari tes level, atau tanya langsung ke admin.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/tes-level" className="btn-primary">Mulai tes level</Link>
              <a href={waLink(config.whatsappAdmin, "Halo, saya mau tanya soal kelas di EnglishKu.")} target="_blank" rel="noreferrer" className="btn-putih"><MessageCircle size={18} /> Tanya admin</a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
