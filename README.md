# Don't Look at Him: The Mortgage Secret Said in Front of Her Son

[![make.fun bounty](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/emasinves0-commits/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/emasinves0-commits/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

A mother asks a plain question about the mortgage. Her son is standing
right there. The answer starts as a deflection — "He has" — corrects
itself mid-breath, lands on a date, and then turns physical: "don't
look at him." She is trying to stop her mother turning toward the
son, and the sentence breaks off exactly where the reason would have
to be spoken aloud. Nobody in the room gets to unhear the part that
did get said.

## The entry

```
His mom asked who'd been paying the mortgage, her son right there. "He has. Well, me. Since March. No — don't look at him. He didn't want—"
```

139 characters: one sentence of context, then the spoken line, and
nothing after the closing quote.

## Running it

`main.ts` is a small Node TypeScript program with no dependencies —
only the `node:fs`, `node:path`, and `node:process` built-ins. It
checks the entry against the bounty gate (well-formed UTF-8, 1–140
code points, not whitespace-only), checks the speech shape (one
context sentence, quoted speech, no text after the closing quote),
then writes `entry.txt` with no trailing newline and mode `0644`.

With Node (type stripping):

```sh
MAKEFUN_OUTPUT_DIR=./out node --experimental-strip-types main.ts
```

With Bun:

```sh
MAKEFUN_OUTPUT_DIR=./out bun run main.ts
```

The output directory comes from `MAKEFUN_OUTPUT_DIR`, falling back to
`OUTPUT_DIR`, and finally to `/output`. It is created recursively if
it does not exist yet. Both runtimes produce a byte-identical
`entry.txt` containing exactly the entry above.
