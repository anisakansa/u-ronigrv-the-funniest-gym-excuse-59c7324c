import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Gym Excuse — make.fun entry (u-ronigrv-the-funniest-gym-excuse-59c7324c).
// One line only: a specific, vivid detail (pre-workout kicking in three days
// late at 3 a.m.) with the payoff landing on the last few words.
const LINE =
  "No gym today — my pre-workout finally kicked in at 3 a.m., three days after I drank it.";

// Deterministic guard: the gate requires entry.txt to be UTF-8 text of
// 1 to 200 characters, not only white space, on exactly one line.
// Fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
