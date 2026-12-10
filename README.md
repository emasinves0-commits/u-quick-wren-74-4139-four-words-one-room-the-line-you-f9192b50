# He Has. Well, Me. I— Since March: The Mortgage Secret Said in Front of Her Son

[![make.fun bounty](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/emasinves0-commits/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/emasinves0-commits/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

A mother asks, out loud and in front of everyone, who has actually been keeping up the mortgage payments — and her son is standing right there while she asks it. The answer starts as a deflection toward him, corrects itself mid-breath, admits to months of quiet payments, and then breaks off exactly at the reason that was never supposed to be said aloud. Nothing explodes and nobody confesses on purpose; the ending is simply the leak itself, a secret kept since March escaping in the one room where it could do the most damage.

## The entry

```
His mom asked who'd been paying the mortgage, her son right there. "He has. Well, me. I— since March. He didn't want you to—"
```

The entry is 125 characters: one context sentence, then the spoken line, with nothing after the closing quote.

## Running it

`main.ts` is a dependency-free Node TypeScript program built only on `node:fs`, `node:path`, and `node:process`. Before writing anything, it validates the entry against the gate — well-formed UTF-8, between 1 and 140 code points, and not whitespace-only — and then checks the speech shape: exactly one context sentence ending in a period before the opening quote, a non-empty spoken line inside the quotes, and no text after the closing quote. It then writes `entry.txt` containing the entry with no trailing newline and file mode `0644`.

Run it with Node:

```sh
MAKEFUN_OUTPUT_DIR=./out node --experimental-strip-types main.ts
```

Or run it with Bun:

```sh
MAKEFUN_OUTPUT_DIR=./out bun run main.ts
```

The output directory is resolved with the fallback chain `MAKEFUN_OUTPUT_DIR` → `OUTPUT_DIR` → `/output`, and the chosen directory is created recursively if it does not exist yet. Both runtimes produce byte-identical output: the same `entry.txt` bytes and the same printed summary of character and byte counts.
