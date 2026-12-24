---
name: funnel-sheet
description: "Build an SH2 funnel sheet: work backward from one objective number through win rate, proposal rate, call rate and capture rate to the reach needed per channel, with 1.2x headroom, every rate traced to eligible rows. Use at SH2 mh2.1d (and its rates at SH2 mh2.4 and mh3.4), or when the operator asks \"does the funnel work\", \"how many leads do we need\", or \"funnel sheet\"."
---

# The funnel sheet

Step file: `${CLAUDE_PLUGIN_ROOT}/play/sh2/funnel-sheet.md` (the device and its rules).

## Do
1. Read `objective.md`. Take one number from it (signed builds, members, sales) and its date.
2. List every real past conversation as a row: who, called, proposal sent (a real one, delivered),
   decided, won. Name each row's eligibility for each rate, and exclude with a reason.
3. Compute each rate from eligible rows only: proposal to win, call to proposal, lead to call,
   reach to lead. A rate with too few rows is a read, marked small n, with its baseline target.
4. A rate marked baseline needed or not usable never enters the math. The math stops at the last
   usable rate; any bridge past it ("one source yields one call") goes under Untested, outside
   the math, with the baseline that will test it.
5. Work backward: wins / win rate = proposals; minus proposals already in hand; / call to
   proposal = calls; x 1.2 = sources needed. Round only at the end.
6. Count sources that land before the objective's date. A source that depends on another deal
   closing counts only if that deal closes in time.
7. Sensitivity: rerun at a lower win rate (one in three) and say what breaks.

## Exit
- reaches the objective on paper with 1.2x headroom, or says by how much it's short and what fixes it
- every rate names eligible and excluded rows; no flagged rate in the math
- `ledger` ties every figure
