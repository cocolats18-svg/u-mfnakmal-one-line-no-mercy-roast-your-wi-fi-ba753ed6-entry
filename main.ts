// One Line, No Mercy: Roast Your Wi-Fi
//
// The entry is a single brutal line about a Wi-Fi network that
// pretends everything is fine (full bars) while abandoning you
// mid-sentence. This script's only job is to deliver that line
// to the judge, untouched, in entry.txt.

import * as fs from "node:fs";
import * as path from "node:path";

// The roast itself — kept verbatim, exactly as submitted.
const ROAST =
  "My Wi-Fi shows full bars and still ghosts me mid-sentence — it's the only relationship where I pay monthly to be ignored in my own home.";

// Where the judge expects the output. Falls back to /output so the
// script still works when run outside the harness.
function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured && configured.length > 0 ? configured : "/output";
}

// Sanity check before writing: the roast must be one single line.
// If it ever came back empty or multi-line, something upstream broke
// and we would rather fail loudly than hand the judge a bad entry.
function validateRoast(roast: string): void {
  if (roast.trim().length === 0) {
    throw new Error("Roast line is empty — refusing to write entry.txt");
  }
  if (roast.includes("\n")) {
    throw new Error("Roast line must be a single line");
  }
}

function deliver(roast: string): void {
  validateRoast(roast);
  const dir = resolveOutputDir();
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "entry.txt"), roast, { encoding: "utf8" });
}

deliver(ROAST);
