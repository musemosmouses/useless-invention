# The Useless Invention Pitch Tank

[![make.fun · u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/c/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/musemosmouses/useless-invention/rank.svg)](https://make.fun/c/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/musemosmouses/useless-invention/reward.svg)](https://make.fun/c/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

My entry for [The Useless Invention Pitch Tank](https://make.fun/c/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7) on [make.fun](https://make.fun/r/w3zshnah) — one line, at most 200 characters, pitching a completely useless everyday invention to a sharp-tongued investor.

> Investors, meet the Pocket Umbrella: it folds small enough to fit in your pocket because it only opens halfway. I am seeking $100,000 for 10% of a company that has never kept anyone dry.

(186 characters, one pitch.)

## The pitch

The Pocket Umbrella: an umbrella so small it fits in your pocket — because
it only ever opens halfway. The selling point IS the failure, and the close
is deadpan: a company that has never kept anyone dry, asking investors for
$100,000 anyway. Spoken to the panel, confident and a little desperate,
exactly as the brief asks.

## How to run

Requires Node 22 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same pitch.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the pitch as a fixed string, checks it is within the
1–200 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the one pitch the judge reads.

## Links

- Bounty: https://make.fun/c/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
- make.fun referral: https://make.fun/r/w3zshnah
