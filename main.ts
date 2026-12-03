// Late Again: Funniest One-Line Excuse
// Writes one line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR locally).
// Revised after round 1 (1487/1859): straight-faced confession — he was
// already in the parking lot, but the car has heated seats and the office
// does not. Fresh premise, punchline on the final words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — I got here at 8:30, but my car has heated seats and this office does not.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
