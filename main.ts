import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I stopped ringing because when your niece asked what I do, you paused eleven seconds and said 'vibes.'";

if (!LINE.trim()) {
  throw new Error("Line is empty or whitespace-only");
}

const codePointCount = [...LINE].length;
if (codePointCount > 280) {
  throw new Error(`Line exceeds 280 code points (has ${codePointCount})`);
}

const lineBreakPattern = new RegExp("[\\n\\r\\x0B\\x0C\\u0085\\u2028\\u2029]");
if (lineBreakPattern.test(LINE)) {
  throw new Error("Line contains line-break characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf-8");

console.log(`Wrote ${[...LINE].length} characters to ${outputPath}`);
