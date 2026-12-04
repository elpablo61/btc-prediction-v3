import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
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
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
console.log(`wrote entry.txt (${FORECAST.length} chars) to ${outDir}`);
