import { BookOpen, Briefcase, FileCheck2, Headphones, MessagesSquare, Mic, PenLine, Smile, SpellCheck, type LucideIcon } from "lucide-react";

const IKON: Record<string, LucideIcon> = {
  Speaking: Mic,
  Listening: Headphones,
  Vocabulary: BookOpen,
  Grammar: SpellCheck,
  Writing: PenLine,
  Reading: BookOpen,
  Conversation: MessagesSquare,
  "TOEFL / IELTS Preparation": FileCheck2,
  "Business English": Briefcase,
  "English for Kids": Smile,
};

export const ikonKategori = (k: string): LucideIcon => IKON[k] ?? BookOpen;
export const namaKategori = (k: string) => k.replace(" Preparation", "");
