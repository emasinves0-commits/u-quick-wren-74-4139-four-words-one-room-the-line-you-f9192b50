# Four Words, One Room: The Line You Said Out Loud

[![Bounty](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/emasinves0-commits/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/emasinves0-commits/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

One line, said out loud in a room, regretted before the sentence finished. His mom asks who has been paying the mortgage — with him sitting right there. The speaker answering for him means to protect him, and the protection is the leak: the payments have been the speaker's since March, and he never told his mother.

## The entry

```
His mom asked who'd been paying the mortgage, him right there. "He has. Well, me. I— since March. He didn't want you to—"
```

121 characters, 125 bytes (UTF-8). The gate allows 1–140 characters.

Why this line: the room is visible in one breath (a mom, her son right there, the person covering for him), the regret needs no explanation (the stumble "Well, me. I— since March" is the secret escaping in front of the one person who was never supposed to hear it), and it sounds spoken rather than written — broken fragments, a correction, a date, and a sentence that runs out before it can be taken back.

## Run

```
node main.ts
```

or

```
bun run main.ts
```

`main.ts` uses only `node:fs` and `node:path`. It validates the entry against the gate (non-blank, 1–140 characters counted as Unicode code points), creates `/output` if needed (or `$OUTPUT_DIR`), and writes the entry to `entry.txt` as UTF-8 with no trailing newline. It prints the line with its character and byte counts, and exits non-zero without writing if the entry would fail the gate.
