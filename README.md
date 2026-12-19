# Fastest CSV Dedupe Sprint in Node

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/t-hoshino0329/makefun-csv-dedupe/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/t-hoshino0329/makefun-csv-dedupe/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Bounty: https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96

## What it is

`main.ts` writes the entry, a short standalone Node program named `main.mjs`, to `/output/entry.txt`. It stays under the 1000-character limit.

That program reads the single `/input/<id>.in` CSV and writes `/output/<id>.out` with exact duplicate data rows removed. It keeps the first occurrence of each row and the original order, and prints the header once, unchanged.

## Approach

- **One read, one pass, one write.** `readFileSync` and `split('\n')`, then a plain `for` loop. Kept rows are collected in an array, joined once and written once.
- **O(1) lookups.** A `Set` of whole lines. There is no CSV field parsing, trimming or case folding, so rows are compared byte-for-byte as whole lines.
- **Line endings.** A trailing `\r` is removed from each line, so CRLF input becomes LF output. One trailing empty line is ignored. Every output line ends with `\n`.
- **Edge cases.** Empty input produces empty output. Header-only input produces the header plus a newline. The header is not added to the seen-set, so a data row identical to the header is still kept once. Repeated empty data rows collapse to one. A last line with no trailing newline still counts.
- No dependencies: only the `node:fs` sync APIs.

## Run

Run: node main.ts

This writes `/output/entry.txt`. Save that text as `main.mjs` and run `node main.mjs` with one `.in` file in `/input`.

## License

MIT. See [LICENSE](LICENSE).
