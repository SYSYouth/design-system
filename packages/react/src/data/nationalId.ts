export interface ParsedNationalId {
  valid: boolean;
  century: number | null;
  year: number | null;
  month: number | null;
  day: number | null;
  dob: string | null;
  gender: "male" | "female" | null;
  governorateCode: string | null;
  age: number | null;
  governorate: string | null;
  bornAbroad: boolean;
}

/**
 * خريطة رمز المحافظة (الأرقام 8–9 من الرقم القومي) → اسم المحافظة.
 * القائمة الرسمية منشورة من مصلحة الأحوال المدنية (27 محافظة + 88 للمولودين
 * خارج الجمهورية). لاحظ أن 06 و05 إلخ مش أكواد رسمية — وبعض الأرقام الحقيقية
 * بتظهر بأكواد مش في القائمة دي (زي 06)، فالخريطة دي لاستخراج الاسم فقط،
 * مش شرط قبول الرقم نفسه (انظر parseEgyptianNationalId).
 */
export const GOVERNORATE_BY_CODE: Record<string, string> = {
  "01": "القاهرة", "02": "الإسكندرية", "03": "بورسعيد", "04": "السويس",
  "11": "دمياط", "12": "الدقهلية", "13": "الشرقية", "14": "القليوبية",
  "15": "كفر الشيخ", "16": "الغربية", "17": "المنوفية", "18": "البحيرة",
  "19": "الإسماعيلية", "21": "الجيزة", "22": "بني سويف", "23": "الفيوم",
  "24": "المنيا", "25": "أسيوط", "26": "سوهاج", "27": "قنا",
  "28": "أسوان", "29": "الأقصر", "31": "البحر الأحمر", "32": "الوادي الجديد",
  "33": "مطروح", "34": "شمال سيناء", "35": "جنوب سيناء", "88": "الخارج",
};

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function normalizeNationalId(raw: string): string {
  let s = "";
  for (const ch of raw) {
    const i = AR_DIGITS.indexOf(ch);
    s += i >= 0 ? String(i) : ch;
  }
  return s.replace(/\D/g, "");
}

export function parseEgyptianNationalId(raw: string): ParsedNationalId {
  const id = normalizeNationalId(raw);
  const base: ParsedNationalId = {
    valid: false, century: null, year: null, month: null, day: null,
    dob: null, gender: null, governorateCode: null, age: null, governorate: null, bornAbroad: false,
  };
  if (!/^\d{14}$/.test(id)) return base;

  const centuryDigit = Number(id[0]);
  if (centuryDigit !== 2 && centuryDigit !== 3) return base;

  const yy = Number(id.slice(1, 3));
  const mm = Number(id.slice(3, 5));
  const dd = Number(id.slice(5, 7));
  const gov = id.slice(7, 9);
  const serial = id.slice(9, 13);
  const genderDigit = Number(serial[3]);

  const year = (centuryDigit === 2 ? 1900 : 2000) + yy;
  const date = new Date(year, mm - 1, dd);
  const validDate =
    date.getFullYear() === year && date.getMonth() === mm - 1 && date.getDate() === dd && date.getTime() <= Date.now();
  // حواجز قليلة عن قصد: 14 رقمًا وقرن وتاريخ ميلاد حقيقي غير مستقبلي فقط.
  // كان شرط «كود المحافظة ضمن القائمة الرسمية» مرفوضًا لأرقام حقيقية بأكواد
  // خارج القائمة المنشورة (مثال موثّق: 31102120600155 بكود 06)، فبقى الكود
  // مرجعًا لاستخراج المحافظة عند معرفته، ومش شرط صحة. والخانة الأخيرة
  // (check digit) خوارزميتها غير منشورة رسميًا فلا نرفض على أساسها أبدًا.
  const valid = validDate;
  let age: number | null = null;
  if (validDate) {
    const now = new Date();
    age = now.getFullYear() - year;
    if (now.getMonth() < mm - 1 || (now.getMonth() === mm - 1 && now.getDate() < dd)) age -= 1;
  }

  return {
    valid,
    century: centuryDigit,
    year,
    month: mm,
    day: dd,
    dob: validDate ? `${year}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}` : null,
    gender: valid ? (genderDigit % 2 === 1 ? "male" : "female") : null,
    governorateCode: gov,
    age,
    governorate: GOVERNORATE_BY_CODE[gov] ?? null,
    bornAbroad: gov === "88",
  };
}

export function isValidEgyptianNationalId(raw: string): boolean {
  return parseEgyptianNationalId(raw).valid;
}