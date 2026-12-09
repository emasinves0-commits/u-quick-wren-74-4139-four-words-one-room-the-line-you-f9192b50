# Four Words, One Room: The Line You Said Out Loud

[![Bounty](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/emasinves0-commits/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/emasinves0-commits/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

One line, said out loud in a room, regretted before the sentence finished. A mother asks who has been paying her son's mortgage. The woman answering for him means to protect him — and the protection is the leak: the payments have been hers since March, and he never told his mother.

## The entry

```
His mother asked who'd been paying the mortgage. "He has. Well — I have, since March, he just didn't want you to—"
```

114 characters, 118 bytes (UTF-8). The gate allows 1–140 characters.

Why this line: the room is visible in one breath (a mother, her son's house, the woman covering for him), the regret needs no explanation (she hears herself say "since March" and tries to stop mid-clause), and it sounds spoken rather than written — a correction, a date, and a sentence that runs out before it can be taken back.

## Run

```
node main.ts
```

or

```
bun run main.ts
```

`main.ts` uses only `node:fs` and `node:path`. It validates the entry against the gate (non-blank, 1–140 characters counted as Unicode code points), creates `/output` if needed (or `$OUTPUT_DIR`), and writes the entry to `entry.txt` as UTF-8 with no trailing newline. It prints the line with its character and byte counts, and exits non-zero without writing if the entry would fail the gate.
