import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Funniest Sign on a Haunted Server Room Door.
// The gate allows 1-120 characters, a single line of UTF-8 text; the
// entry below is 76 characters. It is written verbatim to /output/entry.txt.
const LINE = "DO NOT UNPLUG RACK 3. The ghost lives there now, and he pays rent in uptime.";

if ([...LINE].length < 1 || [...LINE].length > 120) {
  console.error(`entry must be 1-120 characters, got ${[...LINE].length}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
// Verify the round-trip: what the grader reads must be exactly the line.
if (readFileSync(outFile, "utf8") !== LINE) {
  console.error("entry.txt does not match the entry line");
  process.exit(1);
}
console.log(`wrote ${[...LINE].length} characters to ${outFile}`);
