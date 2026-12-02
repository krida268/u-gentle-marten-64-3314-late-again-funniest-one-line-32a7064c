// Late Again: Funniest One-Line Excuse
// Writes one line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR locally).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — my car keys fell down the storm drain, and I spent twenty minutes fishing them out with a magnet and a shoelace.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
