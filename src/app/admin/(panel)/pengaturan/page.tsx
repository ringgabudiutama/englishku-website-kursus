import { prisma } from "@/lib/prisma";
import PengaturanForm from "@/components/PengaturanForm";

export const dynamic = "force-dynamic";

export default async function PengaturanPage() {
  const config = await prisma.siteConfig.findUnique({ where: { id: "main" } });

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-forest-950">Pengaturan</h1>
        <p className="mt-1 text-sm text-ink-500">Ubah info yang tampil di website, nomor WhatsApp, nama, logo, dan kontak</p>
      </div>
      <div className="max-w-2xl">
        <PengaturanForm
          initialData={{
            namaBrand: config?.namaBrand ?? "EnglishKu",
            whatsappAdmin: config?.whatsappAdmin ?? "",
            email: config?.email ?? "",
            alamat: config?.alamat ?? "",
            jamOperasional: config?.jamOperasional ?? "",
            instagram: config?.instagram ?? "",
            logoUrl: config?.logoUrl ?? "",
          }}
        />
      </div>
    </div>
  );
}
