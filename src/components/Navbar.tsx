import Link from "next/link";
import Logo from "@/components/Logo";
import MenuHp from "@/components/MenuHp";
import { MENU } from "@/lib/menu";
import { getSiteConfig } from "@/lib/siteConfig";

export default async function Navbar() {
  const config = await getSiteConfig();
  return (
    <header className="jangan-cetak sticky top-3 z-40 h-0 sm:top-5">
      <div className="relative mx-auto flex h-[62px] w-[min(1200px,100%-24px)] items-center justify-between rounded-2xl border border-white bg-white/90 pl-4 pr-2 shadow-[0_14px_40px_#0b174026] backdrop-blur-lg sm:h-[70px] sm:w-[min(1200px,100%-48px)] sm:pl-6 sm:pr-3">
        <Link href="/" aria-label="Beranda EnglishKu"><Logo url={config.logoUrl} name={config.namaBrand} /></Link>
        <nav className="hidden gap-7 lg:flex">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href} className="text-sm font-semibold text-ink-900 transition hover:text-brand-600">{m.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Link href="/program" className="btn-primary !px-4 !py-2.5 sm:!px-5 sm:!py-3">Daftar kelas</Link>
          <MenuHp />
        </div>
      </div>
    </header>
  );
}
