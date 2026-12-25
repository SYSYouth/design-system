import { readdir, readFile, stat } from "node:fs/promises";
import { resolve, basename } from "node:path";
import { gzipSync } from "node:zlib";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "packages/react/dist");

// Budget is measured on the *transfer* size (gzip) of every emitted JS chunk,
// not on the entry file alone: with code-splitting the entry is tiny while the
// chunks it statically re-exports are still shipped. Raw `index.js` alone was a
// misleading proxy.
const BUDGET = 80 * 1024; // 80 KiB gzip, all JS in dist/

const files = (await readdir(dist)).filter((f) => f.endsWith(".js")).sort();

// Follow static (non-dynamic) relative imports from the entry to know what is
// loaded eagerly. Dynamic `import()` targets are intentionally excluded.
async function staticDeps(file) {
  const src = await readFile(resolve(dist, file), "utf8");
  const out = new Set();
  const patterns = [
    /(?:import|export)\s+[^;]*?from\s*["'](\.\/[^"']+)["']/g,
    /import\s*["'](\.\/[^"']+)["']/g,
  ];
  for (const re of patterns) {
    for (const m of src.matchAll(re)) out.add(basename(m[1]));
  }
  return out;
}

const eager = new Set();
const stack = ["index.js"];
while (stack.length) {
  const f = stack.pop();
  if (!f || eager.has(f) || !files.includes(f)) continue;
  eager.add(f);
  for (const d of await staticDeps(f)) stack.push(d);
}

let totalRaw = 0;
let totalGzip = 0;
const rows = [];
for (const f of files) {
  const raw = (await stat(resolve(dist, f))).size;
  const buf = await readFile(resolve(dist, f));
  const gz = gzipSync(buf).length;
  totalRaw += raw;
  totalGzip += gz;
  rows.push({ f, raw, gz, lazy: !eager.has(f) });
}

const kb = (n) => (n / 1024).toFixed(2);

console.log("Bundle report (packages/react/dist)");
for (const r of rows) {
  console.log(
    `  ${r.lazy ? "lazy " : "eager"}  ${r.f.padEnd(42)} raw ${kb(r.raw).padStart(7)} KiB  gzip ${kb(r.gz).padStart(6)} KiB`,
  );
}
const lazyChunks = rows.filter((r) => r.lazy);
console.log(
  `  totals: raw ${kb(totalRaw)} KiB, gzip ${kb(totalGzip)} KiB across ${files.length} chunks` +
    (lazyChunks.length ? ` (${lazyChunks.length} lazy)` : " (no lazy chunks)"),
);

const eagerRaw = rows.filter((r) => !r.lazy).reduce((a, r) => a + r.raw, 0);
console.log(`  eager static closure: ${kb(eagerRaw)} KiB raw`);

if (!lazyChunks.length) {
  console.error("No lazily-loaded chunk detected — code-splitting is not effective.");
  process.exit(1);
}
if (totalGzip > BUDGET) {
  console.error(
    `Bundle budget exceeded: ${kb(totalGzip)} KiB gzip > ${kb(BUDGET)} KiB (all JS in dist/)`,
  );
  process.exit(1);
}
console.log(`Bundle budget OK: ${kb(totalGzip)} KiB gzip <= ${kb(BUDGET)} KiB`);
