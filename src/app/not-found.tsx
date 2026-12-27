import Link from "next/link";
import Halaman from "@/components/Halaman";

export default function TidakAda() {
  return (
    <Halaman judul="Halaman tidak ditemukan" ket="Alamatnya salah, atau halaman ini hanya bisa dibuka oleh pendaftarnya.">
      <div className="card flex flex-wrap gap-3 p-6"><Link href="/program" className="btn-primary">Lihat program</Link><Link href="/cek" className="btn-outline">Cek pendaftaran</Link></div>
    </Halaman>
  );
}
