/**
 * Generate Material 3 color tokens (reference palettes + system roles) from a
 * brand source color, using the same algorithm as Material Theme Builder.
 *
 * Outputs (DTCG JSON):
 *   tokens/ref/palette.json
 *   tokens/sys/light.json
 *   tokens/sys/dark.json
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  themeFromSourceColor,
  argbFromHex,
  hexFromArgb,
} from "@material/material-color-utilities";

const dir = dirname(fileURLToPath(import.meta.url));
const root = resolve(dir, "..");
const out = (p) => resolve(root, "packages/styles/tokens", p);

const SOURCE = process.env.SYS_SOURCE_COLOR || "#1667e8";
const theme = themeFromSourceColor(argbFromHex(SOURCE));

const TONES = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 99, 100];

const PALETTES = ["primary", "secondary", "tertiary", "neutral", "neutralVariant", "error"];

/* ---- reference palettes ---- */
const palette = {};
for (const name of PALETTES) {
  const p = theme.palettes[name];
  if (!p) continue;
  palette[name] = { $type: "color" };
  for (const t of TONES) palette[name][t] = { $value: hexFromArgb(p.tone(t)) };
}

/* ---- role -> (palette group, light tone, dark tone) ---- */
const ROLES = {
  primary: ["primary", 40, 80],
  "on-primary": ["primary", 100, 20],
  "primary-container": ["primary", 90, 30],
  "on-primary-container": ["primary", 10, 90],
  secondary: ["secondary", 40, 80],
  "on-secondary": ["secondary", 100, 20],
  "secondary-container": ["secondary", 90, 30],
  "on-secondary-container": ["secondary", 10, 90],
  tertiary: ["tertiary", 40, 80],
  "on-tertiary": ["tertiary", 100, 20],
  "tertiary-container": ["tertiary", 90, 30],
  "on-tertiary-container": ["tertiary", 10, 90],
  error: ["error", 40, 80],
  "on-error": ["error", 100, 20],
  "error-container": ["error", 90, 30],
  "on-error-container": ["error", 10, 90],
  surface: ["neutral", 99, 5],
  "on-surface": ["neutral", 10, 90],
  "surface-variant": ["neutralVariant", 90, 30],
  "on-surface-variant": ["neutralVariant", 30, 80],
  "surface-container-lowest": ["neutral", 100, 0],
  "surface-container-low": ["neutral", 95, 10],
  "surface-container": ["neutral", 95, 15],
  "surface-container-high": ["neutral", 90, 20],
  "surface-container-highest": ["neutral", 90, 25],
  outline: ["neutralVariant", 50, 60],
  "outline-variant": ["neutralVariant", 80, 30],
  "inverse-surface": ["neutral", 20, 90],
  "inverse-on-surface": ["neutral", 95, 20],
  "inverse-primary": ["primary", 80, 40],
  scrim: ["neutral", 0, 0],
  shadow: ["neutral", 0, 0],
};

function buildScheme(which) {
  const idx = which === "light" ? 1 : 2;
  const color = { $type: "color" };
  for (const [role, [group, lightTone, darkTone]] of Object.entries(ROLES)) {
    const tone = idx === 1 ? lightTone : darkTone;
    color[role] = { $value: `{palette.${group}.${tone}}` };
  }
  return { color };
}

mkdirSync(out("ref"), { recursive: true });
mkdirSync(out("sys"), { recursive: true });

writeFileSync(out("ref/palette.json"), JSON.stringify({ palette }, null, 2));
writeFileSync(out("sys/light.json"), JSON.stringify(buildScheme("light"), null, 2));
writeFileSync(out("sys/dark.json"), JSON.stringify(buildScheme("dark"), null, 2));

console.log(`Generated M3 color tokens from ${SOURCE}`);
console.log(`  palettes: ${PALETTES.join(", ")}`);
console.log(`  roles: ${Object.keys(ROLES).length} per scheme (light + dark)`);