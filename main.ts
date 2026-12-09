// Four Words, One Room: The Line You Said Out Loud
//
// The bounty asks for one line of direct speech, said out loud in a room
// and regretted in the same breath, with at most one sentence of context
// in front of it. The whole text must fit the gate: UTF-8, 1 to 140
// characters, not only whitespace. This program checks the line against
// that gate and writes it to /output/entry.txt, exactly as it would be
// judged: no trailing newline, no decoration.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. His mom asks who has been paying the mortgage, with him
// sitting right there. The speaker answers for him, kindly, and the
// kindness is the leak: since March the payments have been the
// speaker's, and he never told his mother. The stumble ("Well, me.
// I— since March") is the regret arriving mid-sentence, in front of
// the one person who was never supposed to hear it.
const ENTRY =
  "His mom asked who'd been paying the mortgage, him right there. \"He has. Well, me. I— since March. He didn't want you to—\"";

const GATE_MIN = 1;
const GATE_MAX = 140;

// Count what the gate counts: Unicode code points, so an em dash is one
// character here even though it is three bytes on disk.
function charCount(text: string): number {
  return [...text].length;
}

function byteCount(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

// Refuse to write anything the sealed scorer would mark invalid. Failing
// loudly here is better than shipping a silent zero.
function assertGate(text: string): void {
  if (text.trim() === "") {
    throw new Error("entry is blank; the gate needs real text");
  }
  const n = charCount(text);
  if (n < GATE_MIN || n > GATE_MAX) {
    throw new Error(`entry is ${n} characters; the gate allows ${GATE_MIN}-${GATE_MAX}`);
  }
}

// The judge's first criterion is shape, not quality: the entry has to be a
// line of direct speech, quoted, with at most one sentence of context in
// front of it. Check that shape here so a careless edit to ENTRY cannot
// quietly turn the entry into narration, which loses to any on-subject line.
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
  const contextSentences = context === "" ? 0 : context.split(/[.!?]+/).filter(Boolean).length;
  if (contextSentences > 1) {
    throw new Error(`context runs to ${contextSentences} sentences; the bounty allows one`);
  }
  const after = text.slice(close + 1).trim();
  if (after !== "") {
    throw new Error("text after the quoted line; the bounty allows nothing after it");
  }
}

function outputPath(): string {
  const dir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  return join(dir, "entry.txt");
}

function main(): void {
  assertGate(ENTRY);
  assertSpokenShape(ENTRY);
  const file = outputPath();
  writeFileSync(file, ENTRY, "utf8");
  console.log(`entry written to ${file}`);
  console.log(ENTRY);
  console.log(`characters: ${charCount(ENTRY)} / ${GATE_MAX}`);
  console.log(`bytes: ${byteCount(ENTRY)}`);
}

main();
