// Phone Dies at 1%: One-Line Joke Contest — one original line about the
// moment a phone hits 1% and dies. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My phone at 1% doesn't die — it speed-runs all five stages of grief in my hand and reaches acceptance before I find the charger.";

// The gate only accepts 1–140 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting a bad line.
const charCount = [...line].length; // count code points, not UTF-16 units
if (charCount < 1 || charCount > 140 || line.trim().length === 0) {
  throw new Error(`line is ${charCount} chars; the gate needs 1–140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
