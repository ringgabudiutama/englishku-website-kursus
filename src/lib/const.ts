export const COOKIE_DAFTAR = "englishku_daftar";
export const COOKIE_UBAH = "englishku_coba_ubah";
export const ID_COBA = "mode-coba";
export const PESAN_COBA = "Mode coba: perubahan ini tidak disimpan.";

export const JADWAL = ["Senin dan Rabu, 19.00", "Selasa dan Kamis, 16.00", "Sabtu, 09.00", "Minggu, 13.00"] as const;
export const METODE = { ONLINE: "Online", TATAP_MUKA: "Tatap muka" } as const;
export const STATUS_DAFTAR: Record<string, [string, string]> = {
  BARU: ["Menunggu admin", "bg-sky-100 text-sky-900"],
  DITERIMA: ["Diterima", "bg-emerald-100 text-emerald-900"],
  DIBATALKAN: ["Dibatalkan", "bg-stone-200 text-stone-700"],
};
