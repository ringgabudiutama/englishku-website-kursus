/** Gambar 3D, penjelasan singkat, dan contoh isi tiap jenis kelas, supaya calon siswa langsung paham. */
type Jenis = { gambar: string; arti: string; warna: number; contoh: [string, string][] };

const NGOBROL: [string, string][] = [["How was your weekend?", "Bagaimana akhir pekanmu?"], ["Sounds good!", "Boleh, ide bagus!"], ["Let's grab lunch.", "Ayo makan siang bareng."]];

const JENIS: Record<string, Jenis> = {
  Speaking: { gambar: "speaking", arti: "Latihan bicara di depan orang", warna: 0, contoh: [["Tell me about yourself.", "Ceritakan tentang dirimu."], ["Could you say that again?", "Bisa diulang lagi?"], ["In my opinion, ...", "Menurut saya, ..."]] },
  Listening: { gambar: "listening", arti: "Latihan menyimak percakapan", warna: 1, contoh: [["gonna = going to", "akan"], ["Gate 5 is now boarding.", "Penumpang gerbang 5 silakan naik."], ["Hold on a second.", "Tunggu sebentar."]] },
  Vocabulary: { gambar: "vocab", arti: "Memperbanyak kosakata", warna: 0, contoh: [["apple", "apel"], ["borrow", "meminjam"], ["on time", "tepat waktu"]] },
  Grammar: { gambar: "grammar", arti: "Menyusun kalimat yang benar", warna: 1, contoh: [["She goes home.", "Dia pulang (kebiasaan)."], ["She went home.", "Dia sudah pulang (kemarin)."], ["She is going home.", "Dia sedang pulang."]] },
  Writing: { gambar: "writing", arti: "Menulis esai dan surat", warna: 2, contoh: [["Dear Sir or Madam,", "Pembuka surat resmi"], ["In conclusion, ...", "Kesimpulannya, ..."], ["Best regards,", "Penutup email"]] },
  Reading: { gambar: "reading", arti: "Memahami bacaan", warna: 1, contoh: [["main idea", "gagasan utama"], ["Once upon a time, ...", "Pada suatu hari, ..."], ["however", "namun"]] },
  Conversation: { gambar: "obrolan", arti: "Ngobrol santai berpasangan", warna: 0, contoh: NGOBROL },
  "TOEFL / IELTS Preparation": { gambar: "tes", arti: "Persiapan tes untuk kuliah dan kerja", warna: 0, contoh: [["What does the author imply?", "Apa maksud tersirat penulis?"], ["The word \"rapid\" is closest to ...", "Kata \"rapid\" paling dekat artinya dengan ..."], ["Describe a place you like.", "Ceritakan tempat yang kamu suka."]] },
  "Business English": { gambar: "bisnis", arti: "Bahasa Inggris untuk kantor", warna: 1, contoh: [["Shall we get started?", "Bisa kita mulai?"], ["Please find the file attached.", "Berkasnya saya lampirkan."], ["Sales went up by 24%.", "Penjualan naik 24%."]] },
  "English for Kids": { gambar: "kids", arti: "Belajar sambil bermain", warna: 2, contoh: [["A is for apple!", "A untuk apel!"], ["red, blue, yellow", "merah, biru, kuning"], ["Touch your nose!", "Pegang hidungmu!"]] },
};

export const jenisKelas = (k: string): Jenis => JENIS[k] ?? { gambar: "obrolan", arti: "Kelas bahasa Inggris", warna: 0, contoh: NGOBROL };
export const WARNA_KELAS = ["bg-brand-100", "bg-[#e6e8f6]", "bg-[#ffefcf]"];
export const namaKategori = (k: string) => k.replace(" Preparation", "");
