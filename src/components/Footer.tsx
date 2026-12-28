import Link from "next/link";
import { AtSign, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import TombolCoba from "@/components/TombolCoba";
import { MENU } from "@/lib/menu";
import { getSiteConfig } from "@/lib/siteConfig";
import { waLink } from "@/lib/utils";

export default async function Footer() {
  const c = await getSiteConfig();
  const kontak = [
    { ikon: Clock, isi: c.jamOperasional },
    { ikon: MapPin, isi: c.alamat },
    { ikon: Mail, isi: c.email },
    { ikon: AtSign, isi: c.instagram?.replace(/^@/, "") },
  ].filter((k) => k.isi);

  return (
    <footer className="jangan-cetak bg-forest-950 pb-20 lg:pb-0 text-[15px] text-[#c9cbdc]">
      <div className="wadah grid gap-9 pb-10 pt-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.5fr_1.2fr]">
        <div>
          <Logo onDark url={c.logoUrl} name={c.namaBrand} />
          <p className="mt-4 max-w-[32ch] leading-relaxed">Kursus bahasa Inggris online dan tatap muka, dari dasar sampai persiapan tes.</p>
        </div>
        <div>
          <p className="mb-3 font-bold text-white">Halaman</p>
          <ul>{MENU.map((m) => <li key={m.href}><Link href={m.href} className="block py-1.5 transition hover:text-white">{m.label}</Link></li>)}</ul>
        </div>
        <div>
          <p className="mb-3 font-bold text-white">Kontak</p>
          <ul>
            {kontak.map(({ ikon: Ikon, isi }) => <li key={isi} className="flex gap-2.5 py-1.5"><Ikon size={17} className="mt-0.5 shrink-0" /> {isi}</li>)}
            <li><a href={waLink(c.whatsappAdmin, "Halo, saya mau tanya soal kelas di EnglishKu.")} target="_blank" rel="noreferrer" className="flex gap-2.5 py-1.5 transition hover:text-white"><MessageCircle size={17} className="mt-0.5 shrink-0" /> Chat lewat WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-bold text-white">Lihat sisi pengelola</p>
          <p className="mb-4 leading-relaxed">Buka halaman admin dengan data contoh, tanpa akun.</p>
          <TombolCoba className="btn-putih" />
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wadah flex flex-wrap justify-between gap-3 py-5 text-sm">
          <p>Tempat kursus contoh, dibuat oleh <a href="https://github.com/ringgabudiutama" target="_blank" rel="noreferrer" className="font-bold text-white underline underline-offset-4">Ringga Budi Utama</a> untuk portofolio.</p>
          <Link href="/admin/login" className="hover:text-white">Masuk admin</Link>
        </div>
      </div>
    </footer>
  );
}
