// One Word for the Boss — make.fun entry program.
//
// Writes exactly one word describing a boss to /output/entry.txt.
// The word: "hoverer" — the boss who stands over your shoulder watching
// every keystroke. One word, no caption, no explanation.
//
// The gate the sealed scorer applies: /output/entry.txt must be UTF-8
// text of 1 to 30 characters, not only white space. This program checks
// the word against that gate before writing, so a bad word fails loudly
// here instead of silently scoring 0.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "hoverer";
const OUTPUT_PATH = "/output/entry.txt";

function validate(word: string): void {
  if (word.length < 1 || word.length > 30) {
    throw new Error(`word must be 1-30 characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("word must be a single word with no spaces");
  }
  if (word.trim() !== word || word.length === 0) {
    throw new Error("word must not be only white space");
  }
}

validate(WORD);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, "utf8");
