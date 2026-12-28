"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ClipboardCheck, House, ListChecks } from "lucide-react";

const ISI = [
  { href: "/", label: "Beranda", ikon: House },
  { href: "/program", label: "Kelas", ikon: BookOpen },
  { href: "/tes-level", label: "Tes level", ikon: ListChecks },
  { href: "/cek", label: "Cek daftar", ikon: ClipboardCheck },
];

/** Menu untuk HP, menempel di bawah layar supaya mudah dijangkau jempol. */
export default function MenuBawah() {
  const jalur = usePathname();
  return (
    <nav aria-label="Menu utama" className="jangan-cetak fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t-[1.5px] border-[#ece6e4] bg-white px-2 pb-[max(6px,env(safe-area-inset-bottom))] pt-1.5 lg:hidden">
      {ISI.map(({ href, label, ikon: Ikon }) => {
        const aktif = href === "/" ? jalur === "/" : jalur.startsWith(href) || (href === "/cek" && jalur.startsWith("/bukti"));
        return (
          <Link key={href} href={href} aria-current={aktif ? "page" : undefined} className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-xs ${aktif ? "font-bold text-ink-900" : "font-medium text-ink-500"}`}>
            <span className={`grid h-8 w-14 place-items-center rounded-full ${aktif ? "bg-brand-500" : ""}`}><Ikon size={20} strokeWidth={aktif ? 2.4 : 2} /></span>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
