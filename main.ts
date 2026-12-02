// Release Notes From Real Life — make.fun entry by @dimarz
// Writes one brutally honest changelog line to /output/entry.txt
// and validates the competition gate before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v1.1.3 — Patch: scrolling 'just five more minutes' now correctly logs as two hours. Sleep remains unpatched.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space, and exactly one line (no newline characters).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160) {
  throw new Error(`Gate failed: entry is ${chars} characters (must be 1-160).`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Gate failed: entry is only white space.");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Gate failed: entry must be exactly one line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${chars} chars): ${ENTRY}`);
