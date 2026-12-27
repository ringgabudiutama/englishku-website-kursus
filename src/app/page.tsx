import Image from "next/image";
import Link from "next/link";
import { Award, Briefcase, ChevronRight, FileCheck2, MessageCircle, MessagesSquare, Mic, Users } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProdukCard from "@/components/ProdukCard";
import { semuaKelas } from "@/lib/kelas";
import { getSiteConfig } from "@/lib/siteConfig";
import { formatRupiah, waLink } from "@/lib/utils";

export const dynamic = "force-dynamic";

const PILIHAN = [
  { kategori: "Speaking", judul: "Speaking", ikon: Mic, isi: "Latihan ngobrol sampai berani bicara di depan orang." },
  { kategori: "TOEFL / IELTS Preparation", judul: "TOEFL dan IELTS", ikon: FileCheck2, isi: "Persiapan tes untuk kuliah, beasiswa, dan kerja." },
  { kategori: "Business English", judul: "Business English", ikon: Briefcase, isi: "Bahasa Inggris untuk rapat, email, dan presentasi." },
];

const CARA = [
  { ikon: Users, judul: "Kelas kecil", isi: "Semua siswa kebagian waktu bicara di setiap pertemuan." },
  { ikon: MessagesSquare, judul: "Latihan dulu, teori belakangan", isi: "Kelas dibuka dengan ngobrol, lalu dibahas bagian yang masih salah." },
  { ikon: Award, judul: "Sertifikat di akhir program", isi: "Diberikan setelah kamu menyelesaikan kursus." },
];

export default async function Beranda() {
  const [config, kelas] = await Promise.all([getSiteConfig(), semuaKelas()]);
  const termurah = kelas.length ? Math.min(...kelas.map((k) => k.harga)) : 0;
  const angka = [
    [String(kelas.length), "kelas yang sedang dibuka"],
    ["4", "pilihan jadwal tiap minggu"],
    [formatRupiah(termurah), "biaya kelas paling hemat"],
  ];

  return (
    <>
      <Navbar />
      <section className="relative isolate h-[740px] overflow-clip bg-forest-950 text-white lg:h-[760px]">
        <Image src="/foto/belajar.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[70%_40%] scale-[1.02] blur-[1.5px] brightness-110 saturate-[1.15]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(176deg,#0a1540_0_44%,#13286ecc_54%,#2b2a8a33_70%,#ff4b3c40)] lg:bg-[radial-gradient(420px_520px_at_77%_60%,#ff7a4d59_0,transparent_74%),linear-gradient(96deg,#0a1540_0_30%,#13286eeb_41%,#23308a80_54%,#7a1f6a1f_72%,#ff4b3c40_100%)]" />
        <div className="wadah relative h-full">
          <h1 className="max-w-[640px] lg:max-w-[520px] xl:max-w-[640px] pt-28 text-[2.45rem] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[3.2rem] lg:pt-40 lg:text-[3.2rem] xl:text-[3.9rem]">Belajar bahasa Inggris jadi lebih percaya diri</h1>
          <p className="mt-4 max-w-[30rem] leading-relaxed text-[#d6ddf5] lg:mt-6 lg:text-lg">Kelas speaking, listening, vocabulary, sampai persiapan TOEFL dan IELTS. Bisa online atau tatap muka.</p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Link href="/program" className="btn-primary !px-6 !py-3.5">Lihat program</Link>
            <Link href="/tes-level" className="btn-garis !px-6">Cek levelmu</Link>
          </div>
          <Image src="/foto/mentor.webp" alt="Mentor EnglishKu" width={872} height={1760} quality={90} sizes="(min-width: 1024px) 450px, 200px" priority className="absolute -bottom-12 right-0 h-[390px] w-auto max-w-none drop-shadow-[0_0_34px_#ff9a6a59] lg:bottom-auto lg:right-6 lg:top-[150px] lg:h-[720px] xl:top-[112px] xl:h-[860px]" />
          <p className="absolute bottom-[104px] left-5 -rotate-3 rounded-2xl rounded-br-sm bg-white px-4 py-3 text-[15px] font-bold text-ink-900 shadow-2xl lg:bottom-[190px] lg:left-auto lg:right-[370px] xl:right-[440px] lg:px-5 lg:text-[17px]">
            “How was your day?”<small className="block text-[13px] font-normal text-ink-500">Kelas dimulai dari ngobrol</small>
          </p>
        </div>
      </section>

      <section className="wadah relative z-10 -mt-16 grid gap-4 lg:-mt-24 lg:grid-cols-3 lg:gap-5">
        {PILIHAN.map(({ kategori, judul, ikon: Ikon, isi }, i) => (
          <Link key={kategori} href={kelas.some((k) => k.kategori === kategori) ? `/program?kategori=${encodeURIComponent(kategori)}` : "/program"} className={`group rounded-[20px] border p-6 shadow-[0_22px_50px_#0b174026] transition hover:-translate-y-1 lg:p-7 ${i === 0 ? "border-white/20 bg-gradient-to-br from-forest-600 to-forest-950 text-white" : "border-white bg-white/95 backdrop-blur-lg"}`}>
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-sun-400 to-brand-600 text-white"><Ikon size={27} /></span>
            <h2 className="mt-4 text-xl font-bold">{judul}</h2>
            <p className={`mt-1.5 text-[15px] leading-relaxed ${i === 0 ? "text-[#d6ddf5]" : "text-ink-500"}`}>{isi}</p>
            <span className={`mt-4 flex items-center gap-1.5 text-sm font-bold ${i === 0 ? "text-[#ffb3a8]" : "text-brand-600"}`}>Lihat kelas <ChevronRight size={17} className="transition group-hover:translate-x-1" /></span>
          </Link>
        ))}
      </section>

      <section className="wadah">
        <dl className="mt-6 grid border-b border-[#dde3f3] sm:grid-cols-3">
          {angka.map(([a, b]) => (
            <div key={b} className="flex items-center gap-4 py-4 sm:py-8">
              <dt className="order-2 max-w-[16ch] text-[15px] leading-snug text-ink-500">{b}</dt>
              <dd className="text-[2rem] font-extrabold tracking-[-0.05em] text-brand-600 lg:text-[2.3rem]">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wadah py-14 lg:py-20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="judul max-w-[14ch]">Program dan biaya kursus</h2>
          <Link href="/program" className="flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:underline">Lihat semua program <ChevronRight size={17} /></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{kelas.slice(0, 6).map((k) => <ProdukCard key={k.id} {...k} />)}</div>
      </section>

      <section id="cara-belajar" className="wadah pb-14 lg:pb-20">
        <div className="grid overflow-hidden rounded-[26px] bg-[#10225f] text-white lg:min-h-[420px] lg:grid-cols-[1.05fr_1fr]">
          <div className="relative h-60 lg:h-auto"><Image src="/foto/diskusi.jpg" alt="Siswa berdiskusi di kelas" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" /></div>
          <div className="lengkung relative z-[1] self-center p-7 sm:p-10 lg:py-14 lg:pl-8 lg:pr-12">
            <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em] sm:text-4xl">Kelas interaktif, banyak latihan</h2>
            <ul className="mt-7 space-y-5">
              {CARA.map(({ ikon: Ikon, judul, isi }) => (
                <li key={judul} className="flex gap-4"><Ikon size={25} className="mt-0.5 shrink-0 text-[#ff8a90]" /><div><b className="text-[17px]">{judul}</b><p className="mt-0.5 text-[15px] leading-relaxed text-[#c0caeb]">{isi}</p></div></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wadah pb-16 lg:pb-24">
        <div className="flex flex-col gap-6 rounded-3xl bg-gradient-to-r from-[#c81028] to-[#f4492f] p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-[20ch] text-[1.65rem] font-extrabold leading-tight tracking-[-0.03em] sm:text-3xl">Bingung pilih kelas? Cek levelmu dalam 2 menit</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/tes-level" className="btn-putih">Mulai tes level</Link>
            <a href={waLink(config.whatsappAdmin, "Halo, saya mau tanya soal kelas di EnglishKu.")} target="_blank" rel="noreferrer" className="btn-garis"><MessageCircle size={18} /> Tanya admin</a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
