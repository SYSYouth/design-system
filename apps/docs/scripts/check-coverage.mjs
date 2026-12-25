/**
 * Coverage check: every runtime value exported by @sys/react must appear as a
 * documented item (name: "...") in the docs registry.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const appRoot = resolve(dir, "..");
const indexPath = resolve(appRoot, "../../packages/react/src/index.ts");
const registryPath = resolve(appRoot, "src/registry/index.tsx");

const index = readFileSync(indexPath, "utf8");
const registry = readFileSync(registryPath, "utf8");

const exported = new Set();
for (const m of index.matchAll(/export\s*\{([^}]*)\}/g)) {
  for (const part of m[1].split(",")) {
    const name = part.trim().split(/\s+as\s+/)[0].trim();
    if (name && !name.startsWith("type ")) exported.add(name);
  }
}

const documented = new Set(
  [...registry.matchAll(/name:\s*"([^"]+)"/g)].map((m) => m[1]),
);

const missing = [...exported].filter((n) => !documented.has(n)).sort();

if (missing.length) {
  console.error("Missing from docs registry:");
  for (const n of missing) console.error(`  ${n}`);
  process.exit(1);
}

console.log(
  `Coverage OK: ${exported.size} runtime exports, all documented (${documented.size} registry items).`,
);