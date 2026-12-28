import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

/** Kerangka halaman dalam: judul di atas latar oranye muda, isi di bawahnya. */
export default function Halaman({ judul, ket, children }: { judul: string; ket?: string; children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <header className="jangan-cetak bg-brand-50 pb-24 pt-24 lg:pt-40">
        <div className="wadah">
          <h1 className="max-w-[20ch] text-[2rem] leading-[1.12] tracking-[-0.03em] sm:text-5xl">{judul}</h1>
          {ket && <p className="mt-4 max-w-[56ch] leading-relaxed text-ink-700 [text-wrap:pretty] sm:text-lg">{ket}</p>}
        </div>
      </header>
      <main className="wadah relative z-10 -mt-12 min-h-[40vh] pb-24">{children}</main>
      <Footer />
    </>
  );
}
