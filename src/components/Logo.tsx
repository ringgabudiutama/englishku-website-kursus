/* eslint-disable @next/next/no-img-element */
const UKURAN = { sm: "text-lg", md: "text-xl", lg: "text-2xl" };

export default function Logo({ size = "md", onDark = false, url, name }: { size?: keyof typeof UKURAN; onDark?: boolean; url?: string | null; name?: string | null }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-extrabold tracking-[-0.03em] ${UKURAN[size]} ${onDark ? "text-white" : "text-ink-900"}`}>
      <img src={url || "/icon.svg"} alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-[10px] object-contain" />
      {name || "EnglishKu"}
    </span>
  );
}
