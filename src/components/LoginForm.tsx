"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import TombolCoba from "@/components/TombolCoba";
import Logo from "@/components/Logo";

export default function LoginForm({ logoUrl, brandName }: { logoUrl?: string | null; brandName?: string | null }) {
  return (
    <Suspense fallback={null}>
      <LoginFormInner logoUrl={logoUrl} brandName={brandName} />
    </Suspense>
  );
}

function LoginFormInner({ logoUrl, brandName }: { logoUrl?: string | null; brandName?: string | null }) {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      toast.error(data.error ?? "Gagal masuk");
      return;
    }
    toast.success("Selamat datang kembali!");
    const tujuan = params.get("redirect") ?? "";
    router.push(/^\/admin\/[\w/-]*$/.test(tujuan) ? tujuan : "/admin/dashboard");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-forest-950 to-forest-600 px-4">
      <div className="w-full max-w-sm rounded-xl2 border border-brand-100 bg-white p-8 shadow-card-hover">
        <div className="flex justify-center">
          <Logo url={logoUrl} name={brandName} />
        </div>
        <h1 className="mt-6 text-center font-display text-xl font-bold text-forest-950">Masuk admin</h1>
        <p className="mt-1 text-center text-sm text-ink-500">Khusus untuk pengelola EnglishKu</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label-field">Email</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="admin@englishku.com" />
          </div>
          <div>
            <label className="label-field">Password</label>
            <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" placeholder="Password kamu" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>
        <div className="mt-6 border-t border-[#e8ecf7] pt-5 text-center">
          <p className="mb-3 text-sm text-ink-500">Cuma mau lihat-lihat? Tidak perlu akun.</p>
          <TombolCoba className="btn-outline w-full" />
        </div>
      </div>
    </div>
  );
}
