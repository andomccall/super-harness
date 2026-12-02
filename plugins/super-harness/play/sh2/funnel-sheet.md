# SH2 device: The funnel sheet

Serves: `objective.md`, the short term line. Works backward from the short term number to the reach each channel
must hold, so a campaign that can't reach it fails on paper before mh1.4, not after launch.
Runs in: any mode with SH2, solo or combo. Written at SH2 mh1.3d, re-read at each mh3.2 follow up,
scored at mh4.1. Entry: `objective.md`, `buyer.md`, `offer.md`, and `discovery-addon.md`.
Agent: writer `marketer` · checkers `ledger` (every figure), `critic` (the words)
Skills: `funnel-sheet`
STOP: none (approved inside the mh1.4 STOP)

## Input
- `objective.md`: the number and its date. A plain outcome names the one count that proves it; if it names none, mh1.4 sets one with the client.
- `discovery-addon.md` (past deals, channels and reach); the counts in `intake.md`; the client's CRM history; `campaign.md` channels

## Do
- F1 Write the objective line: the number, the date, where it's counted (the system and the field).
- F2 List every past deal from `discovery-addon.md` as a row: who, reached, replied, called, proposal sent (delivered, not drafted), decided, won.
- F3 For each rate, name its eligible rows and its excluded rows, each exclusion with why (advisory work, not delivered, not decided, outside the period).
- F4 Compute each rate from eligible rows only. Under 10 decided rows is a read, marked small n, with a baseline target and an owner.
- F5 Mark a rate with no eligible rows `[baseline needed]` or "not usable", with an owner and how it gets counted.
- F6 Work backward: objective / win rate = proposals; minus proposals already in hand; / the next rate up; and so on to reach per channel. Round only at the end.
- F7 Stop the math at the last usable rate. A `[baseline needed]` or "not usable" rate never appears in it; count reach in that rate's unit (calls, not sources). A bridging assumption ("one source yields one call") goes under Untested with an owner, never in the math.
- F8 List each source or channel with the date it lands and its condition. A source that lands after the objective date, or whose condition can't clear before it, doesn't count toward the 1.2 times headroom.
- F9 Compare each channel's real reach (list size, attendance, followers, ad inventory at the budget) to the reach needed. The counted sources hold at least 1.2 times the need, or the sheet names where the rest comes from.
- F10 For every paid channel, write its CAC (spend over customers won) and its payback (months of margin to earn the spend back).
- F11 Rerun at a lower win rate (one in three) and say what breaks.
- F12 Write the verdict: reaches the objective with headroom, meets the bare need only, or fails, and by how much.

## Output
- `docs/clients/<slug>/sh2/funnel-sheet.md`

## Exit
- Every rate names its eligible rows and its excluded rows with why.
- No `[baseline needed]` or "not usable" rate appears in the math.
- No source that lands after the objective date counts toward the 1.2 times headroom.
- Every figure ties to a row or a source, and the math foots (`ledger`).
- Every paid channel has a CAC and a payback.
- A funnel short of the need changes (offer, channel or target) before mh1.4, or the verdict says by how much and the client approves it as is.
