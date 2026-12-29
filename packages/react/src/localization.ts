/** Host-provided interface localization. Arabic remains the default for all
 * design-system consumers unless the host explicitly supplies a translator. */
let uiTranslator = (message: string) => message;
let uiDirection: "rtl" | "ltr" = "rtl";

export function configureUILocalization(translate: (message: string) => string, direction: "rtl" | "ltr") {
  uiTranslator = translate;
  uiDirection = direction;
}
export function translateDS(message: string): string { return uiTranslator(message); }
export function translateDSNode<T>(value: T): T {
  return (typeof value === "string" ? uiTranslator(value) : value) as T;
}
export function getUIDirection(): "rtl" | "ltr" { return uiDirection; }
