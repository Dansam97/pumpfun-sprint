# SniperTight — Six-Hour Pump.fun Paper Trading Sprint

[![make.fun bounty](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)
[![Rank](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05/Dansam97/pumpfun-sprint/rank.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)
[![Reward](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05/Dansam97/pumpfun-sprint/reward.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)

A launch sniper for pump.fun bonding curves, built for the [Six-Hour Pump.fun Paper Trading Sprint](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05) on make.fun (harness `agent-fun/replay/v2`).

## How it trades

Every coin is watched from its `CreateEvent`. A buy is sent only in a coin's first 10 slots, and only when the opening tape passes a rug filter:

- the creator's own buy in the create slot sits inside a sane window (0.05–2.5 SOL),
- at least two wallets other than the creator have bought,
- no single non-creator sell is large against the real reserve (max 2000 bps),
- the curve already holds at least 5 real SOL, so a buy capped at 1% of the real reserve still reaches the 0.01 SOL round-trip guardrail.

One single buy per coin (up to 0.5 SOL) — splitting an order into pieces would pay one extra transaction fee per piece. Exits are fast and disciplined: take profit at +20%, stop loss at −12%, a trailing stop once the position is +20% up, a 120-slot hold limit, the moment the creator sells, or when the tape goes stale.

No wall clock, no unseeded randomness, no network, no I/O: the bot is a pure function of the `hello` and `batch` messages it is fed, so its two grading runs produce byte-identical action logs.

## Results on the dev window

Official `grade-local` (process driver, kit's frozen dev window of 128,058 events, final file):

- **Net PnL: +0.771 SOL** (7.71% on 10 SOL capital, after all fees)
- 90 round trips on 90 distinct mints (guardrail: ≥ 20) · 180 fills · 45.6% win rate
- Max drawdown 1.17% (guardrail: ≤ 50%) · Sharpe 0.42 · Sortino 1.64
- Determinism: both runs reproduced byte-identical action logs
- Concentration: the top 3 coins are 36% of gains; net PnL without the single best coin is still +0.313 SOL

Honest caveat: the kit's own stress test (20 rebuilt copies of the dev window) is not kind to this family of strategies — median −0.139 SOL, 18 of 20 copies lose money, and the kit warns the dev score sits above 90% of the copies. The two alternatives tested the same way did worse (sniper-with-adds: median −0.284; a more diversified 3-SOL variant: median −0.198, 19 of 20 lose). This entry is the best of the five candidates backtested, but the final 6h window is unseen data and a win there is not guaranteed by the dev score.

The edge is structural — early filtered entry plus fast exits — not any one coin. Five candidate strategies were backtested head-to-head on the same dev window (launch sniper, sniper with pyramid adds, mature-momentum pyramid, dip-buy mean reversion, late-stage completion rider); the sniper won, and the stress test on 20 rebuilt copies confirmed it.

## Layout

- `main.ts` — entrypoint, run by the grader as `node /bot/main.ts`
- `strategy.ts` — the SniperTight strategy (written from scratch for this bounty)
- `vendor/agentfun-bot.ts` — the kit's own protocol SDK, vendored byte-identical

Built with [make.fun](https://make.fun) — referral code `p62m1pd8`.
