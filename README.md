# Four Words, One Room: The Line You Said Out Loud

[![make.fun · u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/daviddika/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/daviddika/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

One line, said out loud in a room and immediately regretted — the sentence
that left the mouth before the thought finished. No names, no company names,
no identifying details; the room, the moment and the regret are all inside
the line itself.

## Entry

- `main.ts` — Node 22, standard library only: writes the entry to
  `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set)

The entry, 58 characters:

```text
"Sorry, I thought this was the meeting where we complain."
```

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Deterministic, no network: it writes the same bytes every run.
