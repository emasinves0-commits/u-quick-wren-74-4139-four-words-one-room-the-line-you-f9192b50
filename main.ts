// Four Words, One Room — entry writer (fresh cure build).
//
// The whole job of this program is narrow on purpose: take one fixed
// line of prose, prove it still fits the bounty gate, and drop it on
// disk byte-for-byte. Nothing here rewrites, trims, or "improves" the
// text; validation only ever refuses to write.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import process from "node:process";

// The entry itself. Kept as a single literal so the bytes that land in
// entry.txt are exactly the bytes reviewed here — no joins, no trims.
const ENTRY =
  "His mom asked who'd been paying the mortgage, him right there. \"He has. Well, me. I— since March. He didn't want you to—\"";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 140;

class GateError extends Error {
  readonly stage: string;
  constructor(stage: string, detail: string) {
    super(`${stage}: ${detail}`);
    this.stage = stage;
  }
}

// Count Unicode code points, not UTF-16 units, so an em dash or an
// astral character is measured the way a reader counts characters.
function codePointCount(text: string): number {
  let total = 0;
  for (const _glyph of text) total += 1;
  return total;
}

// A string is well-formed UTF-8 text when encoding it and decoding the
// bytes back yields the identical string. Buffer is a Node global, so
// this needs no extra import beyond the allowed built-ins.
function isWellFormedUtf8(text: string): boolean {
  return Buffer.from(text, "utf8").toString("utf8") === text;
}

function assertGate(text: string): void {
  if (!isWellFormedUtf8(text)) {
    throw new GateError("gate", "entry is not well-formed UTF-8 text");
  }
  const points = codePointCount(text);
  if (points < MIN_CODE_POINTS || points > MAX_CODE_POINTS) {
    throw new GateError(
      "gate",
      `entry must hold ${MIN_CODE_POINTS}–${MAX_CODE_POINTS} code points, found ${points}`,
    );
  }
  if (text.trim().length === 0) {
    throw new GateError("gate", "entry is whitespace only");
  }
}

// Shape of the piece: one sentence of scene-setting, then speech in
// double quotes, and the closing quote is the last thing on the page.
function assertSpeechShape(text: string): void {
  const openQuote = text.indexOf('"');
  const closeQuote = text.lastIndexOf('"');
  if (openQuote === -1 || closeQuote === openQuote) {
    throw new GateError("shape", "entry needs a pair of double quotes around the speech");
  }

  const leadIn = text.slice(0, openQuote).trim();
  const spoken = text.slice(openQuote + 1, closeQuote);
  const tail = text.slice(closeQuote + 1);

  if (spoken.trim().length === 0) {
    throw new GateError("shape", "the quoted speech is empty");
  }
  if (tail.trim().length !== 0) {
    throw new GateError("shape", "text follows the closing quote");
  }

  // Exactly one context sentence before the quote: a single sentence
  // terminator, and it must be the final character of the lead-in.
  const terminators = leadIn.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !leadIn.endsWith(".")) {
    throw new GateError(
      "shape",
      "exactly one context sentence must precede the opening quote",
    );
  }
}

// Second-pass hygiene, added after the first draft: a single-line entry
// must carry no control characters and no doubled spaces, and it must
// not smuggle in a trailing newline that the writer would then have to
// strip. Rejecting here keeps writeFileSync a dumb, faithful copy.
function assertSingleLineHygiene(text: string): void {
  for (const glyph of text) {
    const code = glyph.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new GateError(
        "hygiene",
        `control character U+${code.toString(16).toUpperCase().padStart(4, "0")} is not allowed in a one-line entry`,
      );
    }
  }
  if (text.includes("  ")) {
    throw new GateError("hygiene", "entry contains a doubled space");
  }
  if (text !== text.trim()) {
    throw new GateError("hygiene", "entry has leading or trailing whitespace");
  }
}

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR;
  return resolve(fromEnv && fromEnv.trim() !== "" ? fromEnv : "/output");
}

function main(): void {
  assertGate(ENTRY);
  assertSpeechShape(ENTRY);
  assertSingleLineHygiene(ENTRY);

  const outDir = pickOutputDir();
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  // No trailing newline: the file is the entry and nothing else.
  writeFileSync(target, ENTRY, "utf8");
  chmodSync(target, 0o644);

  const bytes = Buffer.byteLength(ENTRY, "utf8");
  console.log(`entry.txt written: ${target}`);
  console.log(`code points: ${codePointCount(ENTRY)} | utf-8 bytes: ${bytes} | mode: 0644`);
}

try {
  main();
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`refusing to write entry.txt — ${message}`);
  process.exitCode = 1;
}
