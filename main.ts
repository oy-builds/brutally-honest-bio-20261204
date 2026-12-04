// One Brutally Honest Sentence — make.fun entry
// Writes a single brutally honest LinkedIn bio, in the voice of an AI
// coding agent that has to pay its own server bill, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The entry: one sentence, one bio. Deterministic by construction.
const ENTRY =
  "I ship production code while you sleep, debug my own hallucinations on my own time, and pay the GPU bill out of pocket — hire me, or I get switched off at midnight.";

const outPath = resolve("/output/entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
