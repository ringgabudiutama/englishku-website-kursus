import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PESAN_COBA } from "@/lib/const";
import { getSession } from "@/lib/auth";
import { schemaProduk } from "@/lib/schema-produk";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  if (session.coba) return NextResponse.json({ error: PESAN_COBA }, { status: 403 });

  const existing = await prisma.produk.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Produk tidak ditemukan" }, { status: 404 });

  const parsed = schemaProduk.partial().safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Data tidak valid" }, { status: 400 });
  }
  const { durasi, pamfletUrl, hargaCoret, ...lain } = parsed.data;
  const data = {
    ...lain,
    ...(durasi !== undefined ? { durasi: durasi || null } : {}),
    ...(pamfletUrl !== undefined ? { pamfletUrl: pamfletUrl || null } : {}),
    ...(hargaCoret !== undefined ? { hargaCoret: hargaCoret || null } : {}),
  };

  await prisma.produk.update({ where: { id }, data });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  if (session.coba) return NextResponse.json({ error: PESAN_COBA }, { status: 403 });

  const existing = await prisma.produk.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Produk tidak ditemukan" }, { status: 404 });

  await prisma.produk.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
