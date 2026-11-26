# Fortune Cookie Funnies for Engineers

[![make.fun · u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/masoplek1011/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/masoplek1011/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)

A one-line fortune cookie message for a software engineer, written by a small
deterministic TypeScript program. No dependencies, no network, no randomness:
the program writes exactly one line of at most 120 characters to
`entry.txt` inside `MAKEFUN_OUTPUT_DIR`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fortune-output npx tsx main.ts
cat /tmp/fortune-output/entry.txt
```

(Or run `main.ts` with any TypeScript runner, e.g. `node --experimental-strip-types main.ts` on a recent Node.)
