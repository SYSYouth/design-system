export interface Governorate {
  value: string;
  label: string;
}

/** All 27 Egyptian governorates, ordered descending by population. */
export const EGYPT_GOVERNORATES: Governorate[] = [
  "القاهرة",
  "الجيزة",
  "الشرقية",
  "الدقهلية",
  "البحيرة",
  "المنيا",
  "القليوبية",
  "سوهاج",
  "الإسكندرية",
  "الغربية",
  "أسيوط",
  "المنوفية",
  "الفيوم",
  "كفر الشيخ",
  "قنا",
  "بني سويف",
  "أسوان",
  "دمياط",
  "الإسماعيلية",
  "الأقصر",
  "السويس",
  "بورسعيد",
  "مطروح",
  "شمال سيناء",
  "البحر الأحمر",
  "الوادي الجديد",
  "جنوب سيناء",
].map((label) => ({ value: label, label }));