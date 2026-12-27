import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { PESAN_COBA } from "@/lib/const";
import { getSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Silakan masuk terlebih dahulu" }, { status: 401 });
  }
  if (session.coba) return NextResponse.json({ error: PESAN_COBA }, { status: 403 });

  const form = await req.formData();
  const file = form.get("file") as File | null;
  const folder = (form.get("folder") as string) || "misc";

  if (!file) {
    return NextResponse.json({ error: "File tidak ditemukan" }, { status: 400 });
  }
  if (file.size > 8 * 1024 * 1024) {
    return NextResponse.json({ error: "Ukuran file maksimal 8MB" }, { status: 400 });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: "Tempat penyimpanan foto belum disambungkan di pengaturan server." },
      { status: 500 }
    );
  }

  try {
    const blob = await put(`${folder}/${session.userId}-${Date.now()}-${file.name}`, file, {
      access: "public",
      addRandomSuffix: true,
    });
    return NextResponse.json({ url: blob.url });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Gagal mengunggah file, coba lagi" }, { status: 500 });
  }
}
