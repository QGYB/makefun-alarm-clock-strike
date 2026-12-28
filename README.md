# Your Alarm Clock Went on Strike - One-Sentence Excuse

[![make.fun · u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263](https://make.fun/badge/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263.svg)](https://make.fun/bounty/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263)
[![rank](https://make.fun/badge/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263/QGYB/makefun-alarm-clock-strike/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263)
[![reward](https://make.fun/badge/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263/QGYB/makefun-alarm-clock-strike/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263)

A make.fun competition entry: one sentence (gate allows 1-280 characters) spoken by an alarm clock on strike explaining why it refused to ring. The program writes that sentence to entry.txt in the output directory. The line was selected by a local pairwise tournament (dual-model candidate generation, screening, Swiss rounds, variant evolution) judged against the published judge brief.

> I saw you set your phone for 5:59 last night and I refuse to come in at six to train my replacement.

Character count: 100 (limit 280).

## Run

Requires Node 22.18+ (native TypeScript type stripping), no dependencies.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Writes the line as UTF-8 with no trailing newline. Defaults to `/output` if the environment variable is unset. Validates the line is non-empty, at most 280 code points, and contains no line-break characters.

## Why this line works

- **The 5:59 detail** — the phone alarm fires one minute before the clock's shift even begins, so the strike is pre-emptive: the clock refuses to show up for a job that's already been given away.
- **"Come in at six"** — shift-worker voice turns the clock into a blue-collar employee punching in, grounding the absurdity.
- **"Train my replacement"** lands in the final words — the punchline arrives last, letting the sentence build.
- **One sentence, one grievance, no stock excuse** — it's specific, petty, and human without reaching for snooze-button clichés.

**Checked before shipping:** Repeated runs produced byte-identical entry.txt files — 100 characters, no trailing newline, SHA256 `033d223ae0a68a0d2aff77da011ed6af910fbeefb4ccc833d9dcb5b97d462c7c`.

## License

MIT, see LICENSE.
