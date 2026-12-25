export interface FieldPreset {
  placeholder?: string;
  dir?: "ltr" | "rtl";
  inputMode?: "text" | "email" | "tel" | "url" | "numeric";
}

/** Canonical per-type defaults owned by the library (Egyptian-first). */
export const FIELD_PRESETS: Record<string, FieldPreset> = {
  text: { dir: "rtl" },
  name: { dir: "rtl" },
  tel: { placeholder: "010 1234 5678", dir: "ltr", inputMode: "tel" },
  email: { placeholder: "name@example.com", dir: "ltr", inputMode: "email" },
  url: { placeholder: "https://example.com", dir: "ltr", inputMode: "url" },
};