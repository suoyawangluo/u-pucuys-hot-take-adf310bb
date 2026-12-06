import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Hot Take — one unhedged sentence, a controversial but true take on AI
// coding agents. The angle: agents do not remove work, they launder it.
// A 500-line diff nobody can review is not a feature shipped, it is
// technical debt moved from the author's keyboard into the review queue,
// where it costs more to understand than it did to generate. The claim
// is specific (the pull request nobody can review), defensibly true
// (agents routinely emit diffs far larger than a human would write),
// and stated without any hedging or setup.
const ENTRY =
  "Your AI coding agent didn't write that feature, it laundered your technical debt into a pull request too big for anyone to review.";

// Gate self-check (kit RULES.txt): entry.txt must be UTF-8 text of 1-199
// characters, not only white space, a single sentence.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// One sentence only: exactly one sentence-ending mark, at the end.
const enders = (ENTRY.match(/[.!?]/g) || []).length;
if (enders !== 1 || !/[.!?]$/.test(ENTRY)) {
  throw new Error(
    `entry must be exactly one sentence (found ${enders} enders, ends with ${JSON.stringify(ENTRY.slice(-1))})`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read-back check: what landed on disk must be byte-identical to ENTRY.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match ENTRY");
}
console.log(`wrote entry.txt (${ENTRY.length} chars, verified byte-identical)`);
