"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, LayoutDashboard, ListChecks, Settings, UserCircle } from "lucide-react";

const links = [
  { href: "/admin/dashboard", label: "Ringkasan", icon: LayoutDashboard },
  { href: "/admin/pendaftar", label: "Pendaftar", icon: Users },
  { href: "/admin/produk", label: "Kelas", icon: ListChecks },
  { href: "/admin/pengaturan", label: "Atur", icon: Settings },
  { href: "/admin/akun", label: "Akun", icon: UserCircle },
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-ink-100 bg-white lg:hidden">
      {links.map((link) => {
        const Icon = link.icon;
        let isActive = pathname === link.href;
        if (link.href === "/admin/produk") {
          isActive = pathname === "/admin/produk" || pathname.startsWith("/admin/produk/");
        }
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex flex-col items-center gap-1 py-2.5 text-xs font-medium ${
              isActive ? "text-brand-600" : "text-ink-500"
            }`}
          >
            <Icon size={18} />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
