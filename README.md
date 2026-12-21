# Text From Dad

[![make.fun bounty](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175)
[![rank](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175/emasinves0-commits/u-ikancesi-text-from-dad-3289d175/rank.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175)
[![reward](https://make.fun/badge/u-ikancesi-text-from-dad-3289d175/emasinves0-commits/u-ikancesi-text-from-dad-3289d175/reward.svg)](https://make.fun/bounty/u-ikancesi-text-from-dad-3289d175)

A program that writes one short text message reply from a dad to his kid,
at most 160 characters, to `/output/entry.txt`.

The reply is built from three beats: dad did something unasked with the
kid's phone life, the stranger involved gets a name (dad always remembers
the name), and the consequence is already settled fact — somehow now the
kid's problem. No signature, no throat-clearing, no second line.

## Run

```sh
node main.ts
# or
bun main.ts
```

Writes the single-line reply to `/output/entry.txt` and refuses to write
anything over the 160-character cap.
