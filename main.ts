// Describe Your Ex in One Word — make.fun entry
//
// The whole verdict is a single word: "Nonrefundable".
// Years of time, attention and money went in; the returns desk is closed.
// The program's only job is to write that one word to /output/entry.txt,
// falling back to ./entry.txt when /output is not writable (local runs).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The one-word verdict on the ex. Exactly one word, no punctuation tricks,
// well inside the competition's 111-character cap.
const WORD = "Nonrefundable";

// Preferred artifact location used by the grader.
const PRIMARY_OUTPUT = "/output/entry.txt";

// Fallback for local runs where /output may not exist or be writable.
const FALLBACK_OUTPUT = join(process.cwd(), "entry.txt");

// Sanity checks mirroring the competition gate: the artifact must be a
// single word of 1..111 characters and not only whitespace.
function validateWord(word: string): void {
  if (word.length < 1 || word.length > 111) {
    throw new Error(`word length ${word.length} outside 1..111`);
  }
  if (word.trim().length === 0) {
    throw new Error("word must not be blank");
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be exactly one word (no whitespace)");
  }
}

// Write the word (plus a trailing newline) to the given path, creating the
// parent directory when needed. Returns true on success.
function writeWord(path: string, word: string): boolean {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, `${word}\n`, "utf8");
    return true;
  } catch {
    return false;
  }
}

// Try each candidate output path in order and write to the first one that
// accepts the file. Throws only when every candidate fails.
function writeToFirstAvailable(paths: string[], word: string): string {
  for (const path of paths) {
    if (writeWord(path, word)) {
      return path;
    }
  }
  throw new Error(`could not write entry to any of: ${paths.join(", ")}`);
}

function main(): void {
  validateWord(WORD);
  const written = writeToFirstAvailable([PRIMARY_OUTPUT, FALLBACK_OUTPUT], WORD);
  console.log(`wrote "${WORD}" to ${written}`);
}

main();
