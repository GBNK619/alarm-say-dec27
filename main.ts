// One Line You Say to Your Alarm Clock
// Deterministic entry generator: writes exactly one line to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nine more minutes and I'll rise, shower, and become the responsible adult I swore I'd be when I set you last night.";

// Validate the gate before writing: one line, 1-160 characters, no newline.
// Count code points (not UTF-16 units) so astral characters are measured fairly.
const codePointLength = [...LINE].length;
if (codePointLength < 1 || codePointLength > 160) {
  throw new Error(`Line length ${codePointLength} is outside 1-160 characters`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("Line must not contain a newline");
}
if (LINE !== LINE.trim()) {
  throw new Error("Line must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`(${codePointLength} characters)`);
