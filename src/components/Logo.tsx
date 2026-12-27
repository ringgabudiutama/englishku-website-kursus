/* eslint-disable @next/next/no-img-element */
const UKURAN = { sm: "text-lg", md: "text-[1.4rem]", lg: "text-[1.7rem]" };

export default function Logo({ size = "md", onDark = false, url, name }: { size?: keyof typeof UKURAN; onDark?: boolean; url?: string | null; name?: string | null }) {
  const nama = name || "EnglishKu";
  const [depan, belakang] = nama.endsWith("Ku") ? [nama.slice(0, -2), "Ku"] : [nama, ""];
  return (
    <span className={`inline-flex items-center gap-2 font-extrabold tracking-[-0.04em] ${UKURAN[size]} ${onDark ? "text-white" : "text-ink-900"}`}>
      <img src={url || "/icon.svg"} alt="" width={32} height={32} className="h-8 w-8 shrink-0 rounded-lg object-contain" />
      <span>
        {depan}
        <span className={onDark ? "text-[#ff8a90]" : "text-brand-600"}>{belakang}</span>
      </span>
    </span>
  );
}
