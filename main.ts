import {
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const FORECAST =
  "Bitcoin closes 6 Dec 2026 at $49,600. After the $59,640→$47,500 crash broke $50,855, sellers exhaust into the $47,500 low and price stabilises just under broken support. Wrong if the daily close breaks $47,500 — then $44,000 follows.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (FORECAST.length < 1 || FORECAST.length > 280) {
  throw new Error(
    `forecast must be 1-280 characters, got ${FORECAST.length}`,
  );
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// Only remove our own previous output instead of wiping the whole
// output directory — a mis-set MAKEFUN_OUTPUT_DIR must never delete
// unrelated files the grader may have placed there.
rmSync(outPath, { force: true });
writeFileSync(outPath, FORECAST, "utf8");
// Verify the round-trip: the file the grader reads must be exactly
// the gated forecast, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== FORECAST) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote entry.txt (${FORECAST.length} chars) to ${outDir}`);
