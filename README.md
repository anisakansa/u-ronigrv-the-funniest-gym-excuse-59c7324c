# The Funniest Gym Excuse

[![make.fun · u-ronigrv-the-funniest-gym-excuse-59c7324c](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![rank](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/anisakansa/u-ronigrv-the-funniest-gym-excuse-59c7324c/rank.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![reward](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/anisakansa/u-ronigrv-the-funniest-gym-excuse-59c7324c/reward.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)

Entry for the [make.fun bounty "The Funniest Gym Excuse"](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c): one line, the funniest excuse for skipping the gym today.

## The line

> No gym today — my pre-workout finally kicked in at 3 a.m., three days after I drank it.

87 characters, one line, one specific vivid detail (a pre-workout that kicks in three days late at 3 a.m.), payoff landing on the last few words.

## How it works

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with a deterministic guard that throws if the line is empty, longer than 200 characters, or spans more than one line — the exact gate the bounty scores.

```sh
node main.ts
```

No wall-clock, no randomness, no network. Deterministic: every run writes the same bytes.

## License

MIT — see [LICENSE](LICENSE).
