import Link from "next/link";
import Logo from "@/components/Logo";
import MenuBawah from "@/components/MenuBawah";
import { MENU } from "@/lib/menu";
import { getSiteConfig } from "@/lib/siteConfig";

/** Di laptop berupa bar putih di atas. Di HP hanya logo, menunya pindah ke bawah layar. */
export default async function Navbar({ gelap = false }: { gelap?: boolean }) {
  const config = await getSiteConfig();
  return (
    <>
      <header className="jangan-cetak absolute inset-x-0 top-0 z-40 lg:sticky lg:top-4 lg:h-0">
        <div className="mx-auto flex items-center justify-between px-5 pt-5 lg:h-[66px] lg:w-[min(1236px,100%-48px)] lg:rounded-full lg:bg-white lg:px-0 lg:pl-4 lg:pr-2 lg:pt-0 lg:shadow-[0_10px_30px_-14px_#5c180999]">
          <Link href="/" aria-label="Beranda EnglishKu" className="flex rounded-full"><Logo url={config.logoUrl} name={config.namaBrand} putihDiHp={gelap} /></Link>
          <div className="hidden items-center gap-8 lg:flex">
            <nav aria-label="Menu utama" className="flex gap-8">
              {MENU.map((m) => (
                <Link key={m.href} href={m.href} className="text-[15px] font-semibold decoration-brand-500 decoration-2 underline-offset-8 hover:underline">{m.label}</Link>
              ))}
            </nav>
            <Link href="/program" className="btn-primary">Daftar kelas</Link>
          </div>
        </div>
      </header>
      <MenuBawah />
    </>
  );
}
