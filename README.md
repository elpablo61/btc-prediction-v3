# Bitcoin Prediction v3

[![Bitcoin Prediction](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![Rank](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/elpablo61/btc-prediction-v3/rank.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![Reward](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/elpablo61/btc-prediction-v3/reward.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)

One-line Bitcoin price forecast for the close of 6 December 2026, entered in the
[Bitcoin Prediction Price Tomorrow](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
competition on make.fun (final round, round 3 of 3).

## The forecast

> Bitcoin closes 6 Dec 2026 at **$49,600**. After the $59,640→$47,500 crash broke $50,855, sellers exhaust into the $47,500 low and price stabilises just under broken support. Wrong if the daily close breaks $47,500 — then $44,000 follows.

## The thesis

Bitcoin crashed hard into 4 December 2026: the 3 December daily candle ran
$58,934.83 open to a $59,639.82 high, then collapsed to a $50,855 low and closed
at $52,853.16. The next day it fell further — 24h down 11.09%, day low $47,500,
last price $48,176 at the time of writing (5 Dec ~05:29 WIB).

That breaks the previous call. The $50,855 level — the 3 December low — is gone,
so any forecast built on a retracement back above $54,000 is dead. The crash leg
is $59,640 down to $47,500, a ~20% flush in about two days.

So this version picks the other side of that leg: the $47,500 low holds. A 20%
two-day flush exhausts sellers; the low is where dip buyers step in, and price
stabilises and drifts back up — but only to just under the broken $50,855 level,
which now acts as resistance. That chain lands on $49,600: above the $47,500
floor, below the broken $50,855 support-turned-resistance, a recovery that
respects the damage rather than pretending the crash never happened.

The falsifier is explicit: a daily close below $47,500 breaks the floor this
call stands on, and then the next leg down is $44,000. The number has room —
roughly $2,100 of air above the low and $1,255 below broken resistance — without
turning into a hedge. One direction, one number.

## How it works

`main.ts` writes the forecast to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`), refusing to write if the text is outside 1–280 characters.

## License

MIT — see [LICENSE](LICENSE).
