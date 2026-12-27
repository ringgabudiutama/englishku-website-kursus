import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FormDaftar from "@/components/FormDaftar";
import Halaman from "@/components/Halaman";
import { satuKelas } from "@/lib/kelas";
import { formatRupiah } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Daftar kelas" };

export default async function DaftarPage({ params }: { params: Promise<{ id: string }> }) {
  const k = await satuKelas((await params).id);
  if (!k) notFound();
  return (
    <Halaman judul="Daftar kelas" ket="Isi datamu dan pilih jadwal. Setelah itu kamu langsung dapat bukti pendaftaran.">
      <FormDaftar kelas={{ id: k.id, nama: k.nama, durasi: k.durasi?.replace(" / ", ", ") ?? "", harga: formatRupiah(k.harga) }} />
    </Halaman>
  );
}
