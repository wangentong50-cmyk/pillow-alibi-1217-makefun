import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

// One funny line, at most 160 characters, spoken by the pillow defending
// itself for making its owner late. The alibi reframes the crime: the
// pillow was not an accomplice, it was law enforcement — legally
// detaining a face while the alarm attempted a kidnapping from a
// pancake dream, which gives the pillow a distinct, self-righteous voice.
const ENTRY =
  "I didn't make him late; I legally detained his face for five minutes after his alarm tried to kidnap him from a dream about pancakes.";

const MAX_CHARS = 160;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty or whitespace only");
  if (text.length > MAX_CHARS)
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS}-char gate`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (!/^I\b/.test(text)) throw new Error("the pillow must speak in first person");
  if (!/\blate\b/i.test(text)) throw new Error("the alibi must address being late");
  if (!/[.!?]$/.test(text)) throw new Error("one crisp line, properly ended");
}

// Structural guard: keep real headroom under the gate so a future edit
// that lengthens the line fails loudly here instead of at the scorer.
function checkMargin(text: string, maxChars: number): void {
  const margin = maxChars - text.length;
  if (margin < 10)
    throw new Error(`only ${margin} chars of margin under the ${maxChars}-char gate`);
}

function main(): void {
  validate(ENTRY);
  checkMargin(ENTRY, MAX_CHARS);
  const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(out, 0o644);
  console.log(`wrote ${ENTRY.length}/${MAX_CHARS} chars to ${out}`);
}

main();
