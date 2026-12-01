// Cat Hotel Review: One Line, No Mercy
// make.fun bounty u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
//
// Hook: the whole hotel is reviewed through three staff encounters, and the
// punchline reframes checkout as a hostage situation — the cat simply sits
// on the suitcase, so nobody leaves. Housekeeping, the chef and the front
// desk all appear in one line, and every clause is a complaint a cat would
// actually make, not a human joke with a cat pasted on it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Housekeeping remade my bed while I was still in it, the chef re-served " +
  "the pâté I rejected yesterday, and checkout is whenever I sit on the suitcase.";

// Gate guard: the sealed scorer needs /output/entry.txt to be UTF-8 text of
// 1-159 characters, not only whitespace, on a single line.
const TRIMMED = LINE.trim();
if (TRIMMED.length === 0 || TRIMMED.length > 159 || LINE !== TRIMMED) {
  console.error(`Gate failed: entry must be 1-159 chars, got ${TRIMMED.length}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("Gate failed: entry must be a single line");
  process.exit(1);
}

// Honour the grader's output-dir override (MAKEFUN_OUTPUT_DIR) instead of
// hardcoding /output, so the same program verifies locally and in the
// sealed sandbox without any change.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
