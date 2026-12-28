/** Kalimat bahasa Inggris di sampul kartu kelas, beserta nomor warnanya. */
const SAMPUL: Record<string, { kalimat: string; warna: number }> = {
  Speaking: { kalimat: "So, tell me about you.", warna: 0 },
  Listening: { kalimat: "Did you hear that?", warna: 1 },
  Vocabulary: { kalimat: "Buy, bought, brought.", warna: 2 },
  Grammar: { kalimat: "Is it who or whom?", warna: 1 },
  Writing: { kalimat: "Dear Sir or Madam,", warna: 2 },
  Reading: { kalimat: "Once upon a time.", warna: 0 },
  Conversation: { kalimat: "Hey, what's new?", warna: 0 },
  "TOEFL / IELTS Preparation": { kalimat: "Choose the best answer.", warna: 1 },
  "Business English": { kalimat: "Shall we get started?", warna: 1 },
  "English for Kids": { kalimat: "A is for apple!", warna: 0 },
};

export const sampulKategori = (k: string) => SAMPUL[k] ?? { kalimat: "Let's learn.", warna: 2 };
export const namaKategori = (k: string) => k.replace(" Preparation", "");
