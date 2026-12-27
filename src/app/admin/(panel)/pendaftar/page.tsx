import DaftarPendaftar from "@/components/DaftarPendaftar";
import { ambilPendaftar } from "@/lib/pendaftar";
import { formatRelatif, formatRupiah } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function PendaftarPage() {
  const data = await ambilPendaftar();
  return (
    <div>
      <h1 className="text-2xl font-bold text-forest-950">Pendaftar</h1>
      <p className="mb-6 mt-1 text-sm text-ink-500">Terima atau batalkan pendaftaran. Bukti milik siswa ikut berubah.</p>
      <DaftarPendaftar data={data.map((d) => ({ ...d, harga: formatRupiah(d.harga), createdAt: formatRelatif(d.createdAt) }))} />
    </div>
  );
}
