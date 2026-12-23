# Your Houseplant Writes Your Performance Review

[![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f/TonyTCFu/houseplant-performance-review/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f/TonyTCFu/houseplant-performance-review/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-houseplant-writes-your-8bce241f)

An annual performance review in the true appraisal format: the rating
first, the receipts after, and a recommendation at the end. The plant
is not complaining — it has already accepted a better offer.

## Entry

> Marcus — Does Not Meet Expectations. Watered 11:47 after 19 days in Lisbon; $34.99 LED never plugged in. Accepted Priya's windowsill. Replace manager.

The entry is 150 of the allowed 200 characters.

## Why this line

- "Does Not Meet Expectations" is the flat corporate verdict, filed
  on the owner by name.
- The receipts are specific: watered at 11:47 after 19 days in
  Lisbon, and a $34.99 LED bought for the plant and never plugged in.
- "Accepted Priya's windowsill" is the irreversible move — the plant
  has taken the transfer, so this review is a resignation, not a plea.
- "Replace manager." is the whole recommendation, in HR's own words.

## Run

```sh
node main.ts
```

This validates the entry (non-empty, single line, no edge whitespace,
at most 200 characters) and writes it to `output/entry.txt` beside
`main.ts`. Set `MAKEFUN_OUTPUT_DIR` to write somewhere else.
