// Deterministic Branch B entry: the same single line on every run.
// Gate: /output/entry.txt must be UTF-8, 1-280 characters, non-blank.
// The line below is written with no trailing newline, in the bed's voice.
// No network, no randomness, no input files are read by this program.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I can't release you: the blanket filed for custody, the pillow is testifying, and your memory foam has memorized you as a load-bearing feature.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
