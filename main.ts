// SAW THE TRIGGER — cold-email subject line formula.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner B of 5; improvement applied: timeframe slot added.
const text =
  "Formula: Saw [trigger] at [company] — want [result] in [timeframe] without [pain]? Example: Saw 3 new warehouses at LoopCart — want fewer stockouts in 30 days without extra headcount?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to entry.txt`);
