import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const names = ["foundations.css", "themes.css", "tokens.css", "components.css"];
const files = names.map((name) => resolve(root, "packages/styles", name));
const sources = await Promise.all(files.map((file) => readFile(file, "utf8")));
const css = sources.join("\n");
const components = sources[names.indexOf("components.css")];
const generated = sources[names.indexOf("tokens.css")];
// Tokens defined outside the generated layer (used for the dead-token check).
const authoredCss = sources
  .filter((_, i) => names[i] !== "tokens.css")
  .join("\n");
// Blank out block comments (preserve line numbers) for rule scans.
const componentsClean = components.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));

const isComment = (t) => t.startsWith("/*") || t.startsWith("*") || t.startsWith("//");
const isTokenDef = (t) => t.startsWith("--");

// 1) Every var(--token) must resolve to a definition (or a known inline token).
const defined = new Set();
for (const match of css.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)) defined.add(match[1]);
const authoredDefined = new Set();
for (const match of authoredCss.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)) authoredDefined.add(match[1]);
const dynamic = new Set(["--stagger-i", "--stat-i"]);

const missing = new Map();
for (const match of css.matchAll(/var\((--[a-zA-Z0-9-]+)/g)) {
  const token = match[1];
  if (defined.has(token) || dynamic.has(token)) continue;
  missing.set(token, (missing.get(token) ?? 0) + 1);
}

// 2) No literal colors (hex / rgb / rgba) inside components.css rules.
const literalRe = /#[0-9a-fA-F]{3,8}\b|rgba?\(/;
const literalHits = [];
componentsClean.split("\n").forEach((line, i) => {
  const t = line.trim();
  if (isTokenDef(t) || isComment(t)) return;
  if (literalRe.test(line)) literalHits.push(`${i + 1}: ${t}`);
});

// 3) No self-referential tokens (--x: var(--x)).
const selfRefRe = /(--[a-zA-Z0-9-]+)\s*:\s*var\(\s*\1\s*\)/;
const selfRefs = [];
css.split("\n").forEach((line, i) => {
  const m = line.match(selfRefRe);
  if (m) selfRefs.push(`${i + 1}: ${m[1]} = var(${m[1]})`);
});

// 4) No physical directional properties in components.css (RTL-first).
const physicalRe = /\b(?:margin|padding|border)-(?:left|right)\b|\binset-(?:left|right)\b|\bfloat:\s*(?:left|right)\b|\btext-align:\s*(?:left|right)\b/;
const physicalHits = [];
componentsClean.split("\n").forEach((line, i) => {
  const t = line.trim();
  if (isTokenDef(t) || isComment(t)) return;
  if (physicalRe.test(line)) physicalHits.push(`${i + 1}: ${t}`);
});

// 5) No raw z-index numbers or raw time durations in components.css (use tokens).
const rawZRe = /z-index:\s*\d/;
const rawTimeRe = /\b\d+(?:\.\d+)?m?s\b/;
const rawLiteralHits = [];
componentsClean.split("\n").forEach((line, i) => {
  const t = line.trim();
  if (isTokenDef(t) || isComment(t)) return;
  if (rawZRe.test(line)) rawLiteralHits.push(`${i + 1} (z-index): ${t}`);
  else if (rawTimeRe.test(line) && !/\b0s\b/.test(line)) rawLiteralHits.push(`${i + 1} (time): ${t}`);
});

// 6) No dead authored component-tier tokens (--sys-*, --btn-*). The generated
//    M3 layer (tokens.css) and primitive/semantic scales are public API and exempt.
const used = new Set();
for (const match of css.matchAll(/var\((--[a-zA-Z0-9-]+)/g)) used.add(match[1]);
const dead = [...authoredDefined].filter(
  (t) => (t.startsWith("--sys-") || t.startsWith("--btn-")) && !used.has(t) && !dynamic.has(t),
);

let failed = false;
const report = (title, items) => {
  if (!items.length) return;
  failed = true;
  console.error(title);
  for (const it of items) console.error(`  ${it}`);
};

if (missing.size) {
  failed = true;
  console.error("Undefined CSS tokens:");
  for (const [t, c] of missing) console.error(`  ${t} (${c} use${c === 1 ? "" : "s"})`);
}
report("Literal colors in components.css (move to a --token):", literalHits);
report("Self-referential tokens (invalid — set a real value):", selfRefs);
report("Physical directional properties in components.css (use logical):", physicalHits);
report("Raw z-index / time literals in components.css (use tokens):", rawLiteralHits);
report("Dead tokens (defined but unused — remove or wire):", dead);

if (failed) process.exit(1);
console.log(
  `Token check passed: ${defined.size} tokens defined (${generated ? "incl. generated M3 layer" : ""}), every var() resolves, no literal colors, no physical props, no raw z/time, no dead authored tokens.`,
);