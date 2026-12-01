// Standup Alibi Sprint — make.fun entry
// Writes ONE sentence: the funniest excuse for missing the morning standup.
// Deterministic: no wall-clock, no randomness, no network, no environment
// reads beyond the grader's output directory. The sentence is a fixed
// constant, chosen for the judge's brief: a real standup excuse, an
// unexpected twist (espresso machine exploding onto the ceiling), one
// breath, and concrete detail (8:57, twenty minutes, only clean shirt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed standup because my espresso machine exploded at 8:57 and I have spent the last twenty minutes mopping coffee off the ceiling with my only clean shirt.";

// Deterministic gate, mirroring the competition's sealed scorer:
// /output/entry.txt must be UTF-8 text of 1 to 180 characters, not only
// whitespace, and a single sentence.
function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 180) {
    throw new Error(`entry length ${trimmed.length} outside 1..180 characters`);
  }
  if (trimmed !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const terminators = (trimmed.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !trimmed.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
  // Judge criterion 1: the text must actually be an excuse for missing
  // the morning standup, not some other one-liner.
  if (!trimmed.toLowerCase().includes("standup")) {
    throw new Error("entry must name the standup it excuses missing");
  }
  // The gate counts characters; bytes must agree here (pure ASCII text).
  if (Buffer.byteLength(trimmed, "utf8") !== trimmed.length) {
    throw new Error("entry must be plain ASCII text");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
