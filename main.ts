import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My neighbour Gary shovelled my car in at 7:15, salted the windshield shut, then fined me through the HOA for being snowed in. Gary won.";

if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error("entry must be one line of 1-140 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
