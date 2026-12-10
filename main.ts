// Four Words, One Room: The Line You Said Out Loud — revision build.
//
// The bounty wants one line of direct speech, said out loud in a room
// and regretted in the same breath, with at most one sentence of
// context in front of it. The gate is plain: UTF-8 text, 1 to 140
// characters, not only whitespace. This program proves the line fits
// that gate and writes it to /output/entry.txt byte-for-byte, with no
// trailing newline and no decoration — exactly as the judge reads it.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. A mother asks who has been paying the mortgage with her
// son standing right there. The woman answering for him means to
// cover for him, and the cover is the leak: the payments have been
// hers since March. The regret is in the stumble itself — "Well, me.
// I— since March" — and the sentence breaks off exactly where the
// reason would have to be spoken aloud. Naming the son ("her son
// right there") makes the room legible at a glance: the worst
// listener is present for every word. Room, secret, worst listener,
// and the wish to unsay it are all inside the line itself.
const ENTRY =
  "His mom asked who'd been paying the mortgage, her son right there. \"He has. Well, me. I— since March. He didn't want you to—\"";

const GATE_MIN = 1;
const GATE_MAX = 140;

// A second, independent count of the same gate, kept deliberately
// separate from charCount: the scorer measures the entry in
// characters, but the file on disk is bytes, and the two numbers
// legitimately differ wherever the line uses a multi-byte character
// (the em dashes). Logging both makes a silent encoding drift
// visible in the run output instead of hiding it.
function describeSize(text: string): string {
  return `${charCount(text)} characters, ${byteCount(text)} bytes`;
}

// Count what the gate counts: Unicode code points, so an em dash is
// one character here even though it is three bytes on disk.
function charCount(text: string): number {
  return [...text].length;
}

function byteCount(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

// Refuse to write anything the sealed scorer would mark invalid.
// Failing loudly here beats shipping a silent zero.
function assertGate(text: string): void {
  if (text.trim() === "") {
    throw new Error("entry is blank; the gate needs real text");
  }
  const n = charCount(text);
  if (n < GATE_MIN || n > GATE_MAX) {
    throw new Error(`entry is ${n} characters; the gate allows ${GATE_MIN}-${GATE_MAX}`);
  }
}

// The first judging criterion is shape: a quoted line of speech with
// at most one sentence of context in front of it. Check that shape so
// a careless edit cannot quietly turn the entry into narration, which
// loses to any on-subject line.
function assertSpokenShape(text: string): void {
  const open = text.indexOf('"');
  const close = text.lastIndexOf('"');
  if (open === -1 || close <= open) {
    throw new Error("entry carries no quoted line of speech");
  }
  const spoken = text.slice(open + 1, close).trim();
  if (spoken === "") {
    throw new Error("the quoted line is empty");
  }
  const context = text.slice(0, open).trim();
  const contextSentences = context === "" ? 0 : (context.match(/[.!?]+/g) ?? []).length;
  if (contextSentences > 1) {
    throw new Error(`context has ${contextSentences} sentences; at most one is allowed`);
  }
  if (text.slice(close + 1).trim() !== "") {
    throw new Error("text after the quoted line; nothing may follow it");
  }
}

// Resolve where the sealed scorer expects the entry. The platform
// sets MAKEFUN_OUTPUT_DIR; OUTPUT_DIR is honoured as a fallback for
// local runs, and /output is the documented default. Order matters:
// the platform variable must win so a stray local setting can never
// redirect the graded file.
function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
}

// Write the entry exactly as the judge reads it: the raw UTF-8 bytes
// of ENTRY, no trailing newline, no decoration. The file is created
// with explicit 0644 permissions so the scorer can read it whatever
// umask the grading container happens to run with.
function writeEntry(text: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  chmodSync(outPath, 0o644);
  return outPath;
}

function main(): void {
  assertGate(ENTRY);
  assertSpokenShape(ENTRY);
  const outPath = writeEntry(ENTRY);
  console.log(`${ENTRY}`);
  console.log(`wrote ${outPath}: ${describeSize(ENTRY)}`);
}

main();
