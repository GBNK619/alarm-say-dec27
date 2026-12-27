// One Line You Say to Your Alarm Clock
// Deterministic entry generator: writes exactly one line to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nine more minutes and I'll rise, shower, and become the responsible adult I swore I'd be when I set you last night.";

// Validate the gate before writing: one line, 1-160 characters, no newline.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`Line length ${LINE.length} is outside 1-160 characters`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("Line must not contain a newline");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`(${LINE.length} characters)`);
