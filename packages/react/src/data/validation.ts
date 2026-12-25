/** Official Egyptian mobile prefixes (NTRA): Vodafone/e&/Orange/WE. */
export const EGYPT_MOBILE_PREFIXES = ["010", "011", "012", "015"] as const;

/** Egyptian mobile: 11 digits 010/011/012/015, or the same 10 digits without leading 0. */
const EG_MOBILE_RE = /^(?:0(?:10|11|12|15)|(?:10|11|12|15))\d{8}$/;
/** Egyptian landline: Cairo/Giza 02+8 digits, Alexandria 03+7 (9 digits), or a two-digit area code 0[4-9]+8 digits (10 digits). A 10-digit number starting with a mobile prefix (010/011/012/015) is NOT a landline — it is a mobile missing one digit. */
const EG_LANDLINE_RE = /^(?:02\d{8}|03\d{7}|0[4-9]\d{8})$/;
/** Mobile prefix with only 10 digits — the classic "missing one digit" typo (e.g. 0102651076). */
const EG_MOBILE_SHORT_RE = /^0(?:10|11|12|15)\d{7}$/;
/** رقم دولي (أجنبي): يبدأ بـ + وكود الدولة ليس 20 (مصر). +20 يُطبَّع للشكل المحلي قبل الفحص. */
const FOREIGN_INTL_RE = /^\+(?!20)\d{7,15}$/;
/** Arabic name: Arabic letters, spaces, hyphen, apostrophe (no Latin/digits). */
const AR_NAME_RE = /^[\u0621-\u064A\u0640\s\-’']+$/;
/** English name: Latin letters, spaces, hyphen, apostrophe. */
const EN_NAME_RE = /^[A-Za-z\s\-']+$/;
/** Standard email: local@domain.tld, no spaces, single @, no leading/trailing/double dots. */
const EMAIL_RE = /^[A-Za-z0-9](?:[A-Za-z0-9._%+-]*[A-Za-z0-9])?@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,}$/;

/**
 * توحيد صيغة رقم الهاتف:
 * - يشيل المسافات/الشرطات/الأقواس ويحوّل الأرقام العربية.
 * - `+20` / `0020` / `20` (كود مصر) → الرقم المحلي بصفر واحد فقط، حتى لو
 *   المستخدم كتب `+20 010…` (صفر زيادة بعد الكود) النتيجة `010…` مش `00…`.
 * - `+0…` (علامة + زيادة على رقم محلي) → الرقم المحلي بدون +.
 * - أي رقم أجنبي آخر (يبدأ بـ + وكوده ليس 20) يُترك كما هو.
 */
export const normalizePhone = (value: string): string => {
  let v = String(value ?? "")
    .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => {
      const code = d.charCodeAt(0);
      return String(code - (code >= 0x660 ? 0x660 : 0x6f0));
    })
    .replace(/[\s\-()]/g, "");
  if (v.startsWith("+20")) v = "0" + v.slice(3).replace(/^0+/, "");
  else if (v.startsWith("0020")) v = "0" + v.slice(4).replace(/^0+/, "");
  else if (/^20\d{9,10}$/.test(v)) v = "0" + v.slice(2).replace(/^0+/, "");
  else if (/^\+0/.test(v)) v = v.slice(1);
  return v;
};

/**
 * رقم هاتف صالح: موبايل مصري (010/011/012/015 — 11 خانة أو 10 بلا صفر)،
 * أرضي مصري (02 + 8 خانات، 03 + 7 خانات للإسكندرية، أو كود منطقة خاناتين + 7)،
 * أو رقم دولي يبدأ بـ + وكوده ليس 20. الباك إند يطبق نفس القواعد حرفيًا.
 */
export const isValidPhone = (value: string): boolean => {
  const v = normalizePhone(value);
  if (v.startsWith("+")) return FOREIGN_INTL_RE.test(v);
  return EG_MOBILE_RE.test(v) || EG_LANDLINE_RE.test(v);
};

/** Strict Egyptian mobile only (010/011/012/015, 11 digits or 10 without leading 0). */
export const isValidEgyptianMobile = (value: string): boolean =>
  EG_MOBILE_RE.test(normalizePhone(value));

/** True when the value looks like an Egyptian mobile missing its last digit (10 digits with a mobile prefix, e.g. 0102651076). */
export const isShortEgyptianMobile = (value: string): boolean =>
  EG_MOBILE_SHORT_RE.test(normalizePhone(value));

/** Standard email validation. */
export const isValidEmail = (value: string): boolean => EMAIL_RE.test(value.trim());

/** Required Arabic name: ≥3 chars, Arabic letters only (no Latin/digits). */
export const isValidArabicName = (value: string): boolean => {
  const v = value.trim();
  return v.length >= 3 && AR_NAME_RE.test(v) && /[\u0621-\u064A]/.test(v);
};

/** Optional English name: if present, ≥3 chars, Latin letters only. */
export const isValidEnglishName = (value: string): boolean => {
  const v = value.trim();
  return v.length === 0 || (v.length >= 3 && EN_NAME_RE.test(v) && /[A-Za-z]/.test(v));
};

export interface ValidationRule {
  field: string;
  rule: string;
  example: string;
}

/** Human-readable rules for UI (rules-first display). */
export const VALIDATION_RULES: ValidationRule[] = [
  { field: "الاسم بالعربي", rule: "إلزامي · 3 أحرف فأكثر · حروف عربية فقط (بدون إنجليزي أو أرقام)", example: "أحمد علي" },
  { field: "Name in English", rule: "اختياري · حروف إنجليزية فقط", example: "Ahmed Ali" },
  { field: "البريد الإلكتروني", rule: "صيغة قياسية: name@domain.tld", example: "ahmed@example.com" },
  { field: "رقم الهاتف", rule: "موبايل مصري 010/011/012/015 أو أرضي (02/03…) أو رقم دولي يبدأ بـ +", example: "01012345678 · 0223456789 · +1 202 555 0123" },
  { field: "المحافظة", rule: "واحدة من 27 محافظة مصرية", example: "القاهرة" },
];