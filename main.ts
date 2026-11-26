// One-Star Review of Something Essential
// Builds a single deadpan one-star review of the sun and writes it to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
//
// The review is filed in earnest against a thing that cannot be fixed:
// the sun turns up every day without being asked, and the sting only
// lands in the last few words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LENGTH = 160;

// The review, in beats: the arrival, the presumption, the all-day stay,
// and the one thing it has never done in return.
const PARTS: string[] = [
  "The sun shows up every morning uninvited,",
  "never asks,",
  "stays all day,",
  "and has never once brought coffee.",
];

function buildEntry(parts: string[]): string {
  const entry = parts.join(" ").trim();
  if (entry.length < 1 || entry.length > MAX_LENGTH) {
    throw new Error(
      `entry must be 1-${MAX_LENGTH} characters, got ${entry.length}: ${entry}`,
    );
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return entry;
}

const entry = buildEntry(PARTS);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
