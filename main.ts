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
// hers since March. The regret is enacted, not described — she hears
// herself, tries to stop her mother turning toward him ("don't look
// at him"), and breaks off mid-defense. Room, secret, worst listener,
// and the wish to unsay it are all inside the line itself.
const ENTRY =
  "His mom asked who'd been paying the mortgage, her son right there. \"He has. Well, me. Since March. No — don't look at him. He didn't want—\"";

const GATE_MIN = 1;
const GATE_MAX = 140;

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

function main(): void {
  assertGate(ENTRY);
  assertSpokenShape(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  chmodSync(outPath, 0o644);
  console.log(`${ENTRY}`);
  console.log(`wrote ${outPath}: ${charCount(ENTRY)} characters, ${byteCount(ENTRY)} bytes`);
}

main();
