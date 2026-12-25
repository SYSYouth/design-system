// جدول حالات الهاتف — يجب أن يطابق حرفيًا
// sysyouth/backend/tests/validation.test.mjs
import { describe, expect, it } from "vitest";
import { isShortEgyptianMobile, isValidPhone, normalizePhone } from "./validation";

const cases = [
  { input: "01012345678", normalized: "01012345678", valid: true },
  { input: "+201012345678", normalized: "01012345678", valid: true },
  { input: "+20 010 1234 5678", normalized: "01012345678", valid: true },
  { input: "002001012345678", normalized: "01012345678", valid: true },
  { input: "201012345678", normalized: "01012345678", valid: true },
  { input: "٠١٠١٢٣٤٥٦٧٨", normalized: "01012345678", valid: true },
  { input: "0101234567", normalized: "0101234567", valid: false },
  { input: "+012736166326", normalized: "012736166326", valid: false },
  { input: "+1 202 555 0123", normalized: "+12025550123", valid: true },
  { input: "+966501234567", normalized: "+966501234567", valid: true },
  { input: "0223456789", normalized: "0223456789", valid: true },
  { input: "+20", normalized: "0", valid: false },
];

describe("normalizePhone / isValidPhone", () => {
  it.each(cases)("$input", ({ input, normalized, valid }) => {
    expect(normalizePhone(input)).toBe(normalized);
    expect(isValidPhone(input)).toBe(valid);
  });

  it("flags a 10-digit mobile as short", () => {
    expect(isShortEgyptianMobile("0102651076")).toBe(true);
    expect(isShortEgyptianMobile("01012345678")).toBe(false);
  });
});
