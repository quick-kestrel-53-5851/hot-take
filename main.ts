// Hot Take — one line on AI coding agents.
// Writes the entry to /output/entry.txt (the grader's output dir),
// falling back to ./output/entry.txt for local runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "The real skill AI coding agents killed isn't writing code, it's reading the code you already shipped.";

// The gate requires 1-199 characters of non-whitespace text, one line.
if (LINE.length < 1 || LINE.length > 199 || /\n/.test(LINE) || !LINE.trim()) {
  throw new Error(`entry line must be 1-199 chars on one line, got ${LINE.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
