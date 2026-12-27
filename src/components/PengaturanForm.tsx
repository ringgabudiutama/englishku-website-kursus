"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ImagePlus, Loader2 } from "lucide-react";

export type PengaturanData = {
  namaBrand: string;
  whatsappAdmin: string;
  email: string;
  alamat: string;
  jamOperasional: string;
  instagram: string;
  logoUrl: string;
};

export default function PengaturanForm({ initialData }: { initialData: PengaturanData }) {
  const router = useRouter();
  const [data, setData] = useState<PengaturanData>(initialData);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  function set<K extends keyof PengaturanData>(key: K, value: PengaturanData[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  async function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    const form = new FormData();
    form.append("file", file);
    form.append("folder", "logo");
    const res = await fetch("/api/upload", { method: "POST", body: form });
    const result = await res.json();
    setUploadingLogo(false);
    if (!res.ok) {
      toast.error(result.error ?? "Gagal mengunggah logo");
      return;
    }
    set("logoUrl", result.url);
    toast.success("Logo berhasil diunggah");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const res = await fetch("/api/pengaturan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    setSubmitting(false);
    if (!res.ok) {
      toast.error(result.error ?? "Gagal menyimpan pengaturan");
      return;
    }
    toast.success("Pengaturan disimpan");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="card p-6">
        <h2 className="font-display text-base font-bold text-forest-950">Nomor WhatsApp</h2>
        <p className="mt-1 text-xs text-ink-500">Nomor ini dipakai untuk semua tombol &ldquo;Daftar / Konsultasi via WhatsApp&rdquo; di website.</p>
        <div className="mt-4">
          <label className="label-field">Nomor WhatsApp Admin</label>
          <input required value={data.whatsappAdmin} onChange={(e) => set("whatsappAdmin", e.target.value)} className="input-field" placeholder="08xx atau 62xx" />
        </div>
      </div>

      <div className="card p-6">
        <h2 className="font-display text-base font-bold text-forest-950">Nama dan logo</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="label-field">Nama tempat kursus</label>
            <input required value={data.namaBrand} onChange={(e) => set("namaBrand", e.target.value)} className="input-field" />
          </div>
        </div>

        <div className="mt-5">
          <label className="label-field">Logo Website</label>
          <p className="mb-2 -mt-1 text-xs text-ink-500">
            Tampil di navbar, footer, dan halaman admin. Pakai PNG/SVG persegi dengan background transparan untuk hasil terbaik.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-ink-100 bg-ink-100/40">
              {data.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={data.logoUrl} alt="Preview logo" className="h-full w-full object-contain p-1.5" />
              ) : (
                <ImagePlus size={18} className="text-ink-300" />
              )}
            </div>
            <label className="flex-1 cursor-pointer rounded-lg border-2 border-dashed border-ink-100 px-4 py-3 text-center hover:border-brand-300">
              <span className="flex items-center justify-center gap-2 text-xs text-ink-500">
                {uploadingLogo ? <Loader2 size={16} className="animate-spin text-brand-500" /> : <ImagePlus size={16} className="text-ink-300" />}
                {data.logoUrl ? "Klik untuk ganti logo" : "Klik untuk unggah logo (maks 8MB)"}
              </span>
              <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="hidden" onChange={handleLogoUpload} disabled={uploadingLogo} />
            </label>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="font-display text-base font-bold text-forest-950">Info Kontak Tambahan</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="label-field">Alamat</label>
            <input value={data.alamat} onChange={(e) => set("alamat", e.target.value)} className="input-field" placeholder="Jl. Contoh No. 123, Kota" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label-field">Jam Operasional</label>
              <input value={data.jamOperasional} onChange={(e) => set("jamOperasional", e.target.value)} className="input-field" placeholder="Senin - Sabtu, 09.00 - 20.00" />
            </div>
            <div>
              <label className="label-field">Email</label>
              <input type="email" value={data.email} onChange={(e) => set("email", e.target.value)} className="input-field" placeholder="halo@englishku.com" />
            </div>
          </div>
          <div>
            <label className="label-field">Instagram</label>
            <input value={data.instagram} onChange={(e) => set("instagram", e.target.value)} className="input-field" placeholder="@englishku" />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button type="submit" disabled={submitting || uploadingLogo} className="btn-primary">
          {submitting ? "Menyimpan..." : "Simpan Pengaturan"}
        </button>
      </div>
    </form>
  );
}
