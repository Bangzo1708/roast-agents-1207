import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My '10x' agent saved me 4 minutes drafting one email, then spent 47 minutes confidently deleting the wrong production database.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
