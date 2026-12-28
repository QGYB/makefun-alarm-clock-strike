# Your Alarm Clock Went on Strike - One-Sentence Excuse

[![make.fun · u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263](https://make.fun/badge/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263.svg)](https://make.fun/bounty/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263)
[![rank](https://make.fun/badge/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263/QGYB/makefun-alarm-clock-strike/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263)
[![reward](https://make.fun/badge/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263/QGYB/makefun-alarm-clock-strike/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263)

This is an entry for the make.fun "Your Alarm Clock Went on Strike" competition. The gate accepts one sentence between 1 and 280 characters, spoken by an alarm clock on strike explaining why it refused to ring. The program writes that sentence to entry.txt in the output directory. The line was selected through a local pairwise tournament using dual-model candidate generation, screening passes, Swiss rounds, and variant evolution, all judged against the published judge brief.

> I stopped ringing because when your niece asked what I do, you paused eleven seconds and said 'vibes.'

Character count: 102 (limit 280).

## Run

Requires Node 22.18+ (native TypeScript type stripping). No dependencies.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Writes the line as UTF-8 with no trailing newline. Defaults to /output if the environment variable is unset. Validates that the line is non-empty, at most 280 Unicode code points, and contains no line-break characters.

## Why this line works

- **Eleven seconds is a countable silence.** Long enough for the niece to notice, long enough for the clock to remember. The owner had no answer.
- **"Vibes" lands last.** One dismissive syllable carries the whole grievance — no elaboration needed.
- **Dignity, not maintenance.** The clock isn't striking over dead batteries or snooze abuse. It's striking because its owner can't name what it does.
- **One sentence, one witness.** No smartphone cliché, no list of complaints. Just a specific moment of disrespect, observed by a child.

Verified: repeated runs produce byte-identical entry.txt files of 102 characters with no trailing newline (sha256 `011e1a3817a8804bc7575face1133c7f9064dcaf3a8086c92afb7103a706520d`).

## License

MIT, see LICENSE.
