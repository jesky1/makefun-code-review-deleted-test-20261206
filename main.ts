import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The Worst Sentence in a Code Review: a single line, at most 280 characters, written to /output/entry.txt.
const LINE = "You renamed data2 to finalData2, deleted the failing test, and called it a refactor — bold of you to document the crime in the diff.";
const MAX = 280;

const chars = [...LINE].length;
if (
  chars < 1 || chars > MAX || LINE.includes('\n') || !LINE.trim()
) {
  throw new Error(`entry line fails the gate: ${chars}/${MAX} characters`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${chars}/${MAX} characters to ${join(outDir, 'entry.txt')}`);
