// Funniest One-Line Programmer Horoscope
// Writes a single original programmer horoscope line to /output/entry.txt.
// Deterministic: no randomness, no network, no files outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Mercury moves into your pull request this week: every reviewer will approve it in seconds, then rewrite the whole thing at 2 a.m. while you sleep.";

function main(): void {
  const outputDir = "/output";
  const outputPath = join(outputDir, "entry.txt");

  // Gate check: the entry must be 1-159 characters, one line, not blank.
  if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159) {
    throw new Error(`Horoscope must be 1-159 characters, got ${HOROSCOPE.length}`);
  }
  if (HOROSCOPE.trim().length === 0 || HOROSCOPE.includes("\n")) {
    throw new Error("Horoscope must be a single non-blank line");
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, HOROSCOPE + "\n", "utf8");
}

main();
