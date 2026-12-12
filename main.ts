import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required to install updates: I picked your deadline, unsaved doc, and 40 unsaved tabs to debut a rounder Settings icon. [Restart Now] [Be betrayed at 3 a.m. instead]";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
