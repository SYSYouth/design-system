import DOMPurify from "dompurify";

export function sanitizeHtml(html: string): string {
  if (typeof window === "undefined" || typeof DOMPurify === "undefined") return "";
  return DOMPurify.sanitize(html, {
    ADD_ATTR: ["dir"],
    FORBID_TAGS: ["script", "style", "iframe", "object", "embed"],
    FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover"],
  });
}