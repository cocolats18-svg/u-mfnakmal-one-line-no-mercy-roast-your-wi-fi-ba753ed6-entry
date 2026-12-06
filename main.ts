import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "My Wi-Fi shows full bars and still ghosts me mid-sentence — it's the only relationship where I pay monthly to be ignored in my own home.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
