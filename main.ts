// The Easiest Bounty in the World — one word, and nothing else.
//
// The whole bounty is: say one word. So this program does exactly one
// thing, and does it with a completely straight face. No arguments, no
// input files, no network, no options. It picks the word, checks it is
// a single valid word, writes it to entry.txt, and reads it back to
// prove the bytes on disk are the word it meant to write.
//
// The word: "defenestration" — the act of throwing someone out of a
// window. It is a real dictionary word, and it wins its single breath
// on three fronts at once: it is funny (the image lands instantly),
// it is strange (nobody expects a word for that to exist, let alone
// to sound so formal), and it carries force (it is a violent act
// dressed in Latinate politeness). It is not the obvious first word
// anyone reaches for — no serendipity, no petrichor, no sonder —
// and it needs no explanation or context to hit. One word, one
// window, one exit.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. Exactly one word.
const WORD = "defenestration";

// The gate the sealed scorer applies: UTF-8 text, 1 to 280 characters,
// not only white space. The judge's first criterion is stricter still:
// exactly one word — more than one word, or something that is not a
// word at all, loses to any real single word. So validate both.
const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Non-empty and inside the gate's length cap.
if (WORD.length === 0) fail("word is empty");
if (WORD.length > MAX_CHARS) {
  fail(`word is ${WORD.length} characters, over the ${MAX_CHARS} cap`);
}

// Not only white space.
if (WORD.trim().length === 0) fail("word is only white space");

// Exactly one word: no white space anywhere, and letters only, so the
// text cannot smuggle in a second word, punctuation, or a sentence.
if (/\s/.test(WORD)) fail("word contains white space, so it is not one word");
if (!/^[A-Za-z]+$/.test(WORD)) {
  fail("word must be letters only to be exactly one word");
}

// One token, by the same rule the judge reads: split on white space,
// there must be exactly one piece.
if (WORD.trim().split(/\s+/).length !== 1) {
  fail("word splits into more than one token");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, WORD, "utf8");

// Read it back and verify byte-for-byte: what the judge reads must be
// exactly the word above, no trailing newline, no extra byte.
const readBack = readFileSync(outputPath, "utf8");
if (readBack !== WORD) {
  fail(
    `read-back mismatch: wrote ${JSON.stringify(WORD)} ` +
      `but read back ${JSON.stringify(readBack)}`,
  );
}

console.log(`wrote ${outputPath}: ${JSON.stringify(WORD)} (${WORD.length} chars, 1 word)`);
