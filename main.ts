// Fortune Cookie Funnies for Engineers
// Writes one fortune cookie message for a software engineer to /output/entry.txt.
// Node 22 stdlib only. Deterministic: the same entry every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "A stranger will soon change your life: the intern who just force-pushed to main.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
