import { NextRequest, NextResponse } from "next/server";
import { schemaProduk } from "@/lib/schema-produk";
import { prisma } from "@/lib/prisma";
import { PESAN_COBA } from "@/lib/const";
import { getSession } from "@/lib/auth";


export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  if (session.coba) return NextResponse.json({ error: PESAN_COBA }, { status: 403 });

  const body = await req.json().catch(() => null);
  const parsed = schemaProduk.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Data tidak valid" }, { status: 400 });
  }
  const d = parsed.data;

  const produk = await prisma.produk.create({
    data: {
      adminId: session.userId,
      kategori: d.kategori,
      nama: d.nama,
      deskripsi: d.deskripsi,
      fitur: d.fitur,
      level: d.level,
      durasi: d.durasi || null,
      harga: d.harga,
      hargaCoret: d.hargaCoret || null,
      pamfletUrl: d.pamfletUrl || null,
      populer: d.populer ?? false,
      status: d.status,
    },
  });

  return NextResponse.json({ ok: true, id: produk.id });
}
