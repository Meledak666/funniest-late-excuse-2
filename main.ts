// The Funniest One-Line Late Excuse
// One sentence, one beat: the coffee had not landed yet, so whoever
// walked out the door this morning was not the final version of me.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — my coffee hadn't kicked in, so the person who left home was only a rough draft.";

// Gate guard: one sentence, 1-160 characters, never blank. If a future
// edit breaks the brief, fail loudly here instead of in the sandbox.
const sentences = excuse.split(/[.!?]+/).filter((part) => part.trim().length > 0);
if (excuse.length < 1 || excuse.length > 160 || sentences.length !== 1) {
  throw new Error(`excuse breaks the gate: ${excuse.length} chars, ${sentences.length} sentences`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
