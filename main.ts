import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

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
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length} characters to ${join(outDir, "entry.txt")}`);
