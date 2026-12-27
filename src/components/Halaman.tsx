import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

/** Kerangka halaman dalam: judul di atas latar biru, isi di bawahnya. */
export default function Halaman({ judul, ket, children }: { judul: string; ket?: string; children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <header className="jangan-cetak bg-[radial-gradient(700px_360px_at_88%_100%,#e0202f99,transparent_70%),linear-gradient(100deg,#0a1540,#1d3a94)] pb-24 pt-32 text-white lg:pt-40">
        <div className="wadah">
          <h1 className="max-w-[20ch] text-[2.1rem] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-5xl">{judul}</h1>
          {ket && <p className="mt-4 max-w-[52ch] leading-relaxed text-[#d6ddf5] sm:text-lg">{ket}</p>}
        </div>
      </header>
      <main className="wadah relative z-10 -mt-12 min-h-[40vh] pb-20">{children}</main>
      <Footer />
    </>
  );
}
