import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import LogoutButton from "@/components/LogoutButton";
import Logo from "@/components/Logo";
import { redirect } from "next/navigation";
import { selesaiCoba } from "@/app/actions";
import { getSession } from "@/lib/auth";
import { getSiteConfig } from "@/lib/siteConfig";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const [session, config] = await Promise.all([getSession(), getSiteConfig()]);
  if (!session) redirect("/admin/login");

  return (
    <>
      {session?.coba && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-brand-600 to-[#e8441f] px-4 py-3 text-sm text-white sm:px-6">
          <p><b>Mode coba admin.</b> Nama pendaftarnya karangan. Status boleh kamu ubah, sedangkan kelas dan pengaturan tidak akan tersimpan.</p>
          <form action={selesaiCoba}><button className="rounded-lg bg-white px-4 py-2 font-bold text-brand-700">Selesai mencoba</button></form>
        </div>
      )}
    <div className="flex min-h-screen bg-[#f1f4fc]">
      <Sidebar logoUrl={config.logoUrl} brandName={config.namaBrand} />
      <div className="flex min-w-0 flex-1 flex-col pb-16 lg:pb-0">
        <header className="flex h-16 items-center justify-between border-b border-ink-100 bg-white px-4 sm:px-6">
          <div className="lg:hidden">
            <Logo size="sm" url={config.logoUrl} name={config.namaBrand} />
          </div>
          <div className="ml-auto flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold text-ink-900">{session?.name}</p>
              <p className="text-xs text-ink-500">{session?.email}</p>
            </div>
            {session?.coba ? null : <LogoutButton />}
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>
      <MobileNav />
    </div>
    </>
  );
}
