// Entry writer for the mortgage-secret line: validates the text,
// then writes it byte-for-byte to entry.txt in the output directory.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

// The complete entry text. It is a single line made of one context
// sentence followed by one spoken line in straight ASCII quotes.
const ENTRY =
  "His mom asked who'd been paying the mortgage, her son right there. \"He has. Well, me. I— since March. He didn't want you to—\"";

// The bounty gate allows at most 140 characters, counted as code
// points rather than UTF-16 code units or UTF-8 bytes.
const MAX_CODE_POINTS = 140;
const MIN_CODE_POINTS = 1;
const OUTPUT_FILENAME = "entry.txt";
const OUTPUT_MODE = 0o644;

// Reject strings that cannot be encoded as well-formed UTF-8.
// A JavaScript string can hold lone surrogates, which have no
// valid UTF-8 encoding, so they are treated as malformed input.
function assertWellFormedUtf8(value: string): void {
  for (let index = 0; index < value.length; index += 1) {
    const unit = value.charCodeAt(index);
    const isHighSurrogate = unit >= 0xd800 && unit <= 0xdbff;
    const isLowSurrogate = unit >= 0xdc00 && unit <= 0xdfff;
    if (isHighSurrogate) {
      const next = value.charCodeAt(index + 1);
      const hasLowPartner = next >= 0xdc00 && next <= 0xdfff;
      if (!hasLowPartner) {
        throw new Error("ENTRY is not well-formed UTF-8: lone high surrogate.");
      }
      index += 1;
    } else if (isLowSurrogate) {
      throw new Error("ENTRY is not well-formed UTF-8: lone low surrogate.");
    }
  }
  // Round-tripping through a UTF-8 buffer must reproduce the
  // original string exactly; replacement characters would mean
  // some part of the input did not survive encoding.
  const roundTripped = Buffer.from(value, "utf8").toString("utf8");
  if (roundTripped !== value) {
    throw new Error("ENTRY is not well-formed UTF-8: encoding is lossy.");
  }
}

// Count Unicode code points, so an em dash counts once even
// though it occupies three bytes in UTF-8.
function countCodePoints(value: string): number {
  return [...value].length;
}

// Apply the general gate checks: well-formed text, a length
// inside the allowed window, and real content rather than
// whitespace alone.
function validateGate(value: string): void {
  assertWellFormedUtf8(value);
  const count = countCodePoints(value);
  if (count < MIN_CODE_POINTS || count > MAX_CODE_POINTS) {
    throw new Error(
      `ENTRY must contain ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} code points, got ${count}.`,
    );
  }
  if (value.trim().length === 0) {
    throw new Error("ENTRY must not be whitespace-only.");
  }
}

// Count occurrences of a single character, used to make sure
// the speech uses exactly one pair of straight quotes.
function countOccurrences(value: string, needle: string): number {
  let total = 0;
  for (const character of value) {
    if (character === needle) {
      total += 1;
    }
  }
  return total;
}

// Check the required shape: exactly one context sentence that
// ends with a period before the opening quote, a non-empty
// spoken line between the quotes, and nothing at all after
// the closing quote.
function validateSpeechShape(value: string): void {
  if (countOccurrences(value, "\"") !== 2) {
    throw new Error("ENTRY must contain exactly one pair of double quotes.");
  }
  const openingQuote = value.indexOf("\"");
  const closingQuote = value.lastIndexOf("\"");
  if (openingQuote <= 0 || closingQuote <= openingQuote) {
    throw new Error("ENTRY must place speech after the context sentence.");
  }
  if (closingQuote !== value.length - 1) {
    throw new Error("ENTRY must end at the closing quote with no trailing text.");
  }
  const context = value.slice(0, openingQuote).trimEnd();
  const speech = value.slice(openingQuote + 1, closingQuote);
  if (speech.trim().length === 0) {
    throw new Error("ENTRY speech inside the quotes must not be empty.");
  }
  if (!context.endsWith(".")) {
    throw new Error("ENTRY context must end with a period before the quote.");
  }
  const sentenceCount = countOccurrences(context, ".");
  if (sentenceCount !== 1) {
    throw new Error(
      `ENTRY context must be exactly one sentence, found ${sentenceCount} periods.`,
    );
  }
}

// Resolve where the entry file belongs. An explicit make.fun
// output directory wins, then a generic output directory, and
// finally the conventional container path.
function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
}

// Create the output directory (and any parents) if needed so
// the write step can assume the destination exists.
function ensureOutputDir(directory: string): void {
  mkdirSync(directory, { recursive: true });
}

// Write the entry exactly as defined, with no trailing newline,
// then set a predictable readable mode regardless of umask.
function writeEntry(directory: string, value: string): string {
  const outputPath = join(directory, OUTPUT_FILENAME);
  writeFileSync(outputPath, value, "utf8");
  chmodSync(outputPath, OUTPUT_MODE);
  return outputPath;
}

// Validate, write, and report. The printed summary counts
// characters as code points and bytes as UTF-8 bytes, both
// computed from the entry itself rather than hardcoded.
function main(): void {
  validateGate(ENTRY);
  validateSpeechShape(ENTRY);
  const outputDir = resolveOutputDir();
  ensureOutputDir(outputDir);
  const outputPath = writeEntry(outputDir, ENTRY);
  const characterCount = countCodePoints(ENTRY);
  const byteCount = Buffer.byteLength(ENTRY, "utf8");
  console.log(ENTRY);
  console.log(`wrote ${outputPath}: ${characterCount} characters, ${byteCount} bytes`);
}

main();
