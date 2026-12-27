"use client";

import { useFormStatus } from "react-dom";
import { KeyRound, Loader2 } from "lucide-react";
import { masukCoba } from "@/app/actions";

export default function TombolCoba({ tujuan, className = "btn-primary" }: { tujuan?: string; className?: string }) {
  return (
    <form action={masukCoba}>
      <input type="hidden" name="tujuan" value={tujuan ?? ""} />
      <Tombol className={className} />
    </form>
  );
}

function Tombol({ className }: { className: string }) {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className={className}>
      {pending ? <Loader2 size={16} className="animate-spin" /> : <KeyRound size={16} />} Coba sebagai admin
    </button>
  );
}
