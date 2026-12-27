"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { MENU } from "@/lib/menu";

export default function MenuHp() {
  const [buka, setBuka] = useState(false);
  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => setBuka(!buka)} aria-expanded={buka} aria-label={buka ? "Tutup menu" : "Buka menu"} className="grid h-11 w-11 place-items-center rounded-lg text-ink-900">
        {buka ? <X size={22} /> : <Menu size={22} />}
      </button>
      {buka && (
        <nav className="absolute inset-x-0 top-[calc(100%+8px)] rounded-2xl bg-white p-3 shadow-2xl">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href} onClick={() => setBuka(false)} className="block rounded-lg px-4 py-3 text-[15px] font-semibold text-ink-900 hover:bg-forest-50">
              {m.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
