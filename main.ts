import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I saw you set your phone for 5:59 last night and I refuse to come in at six to train my replacement.";

// Validation: line must not be empty or whitespace-only
if (!LINE.trim()) {
  throw new Error("Line must not be empty or whitespace-only");
}

// Validation: at most 280 Unicode code points
const codePointCount = [...LINE].length;
if (codePointCount > 280) {
  throw new Error(`Line exceeds 280 code points (has ${codePointCount})`);
}

// Validation: no line-break characters (LF, CR, VT, FF, NEL, LS, PS)
const lineBreakPattern = new RegExp("[\\n\\r\\v\\f\\u0085\\u2028\\u2029]");
if (lineBreakPattern.test(LINE)) {
  throw new Error("Line contains forbidden line-break characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

console.log(`Wrote ${codePointCount} characters to ${outputPath}`);
