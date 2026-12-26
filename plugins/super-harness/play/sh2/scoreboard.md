# SH2 device: The sales scoreboard

Serves: `objective.md`, the long term line. One row per SH2 run, so each run is measured the same way and
the play learns which campaigns work, and how fast.
Runs in: any mode with SH2, solo or combo. A row is added at SH2 mh4.1c; the play's own mh4 reads the
whole board ([../uh/play-mh4.md](../uh/play-mh4.md)). Entry: `post.md` Results written.
Agent: writer `marketer` · checker `ledger` (every cell against the Step log and its source)
Skills: none
STOP: none

## Input
- `run.md` § Step log (the dates)
- `docs/clients/<slug>/sh2/asks.md`, `post.md`

## Do
- S1 Write UH0.1 to the campaign yes (mh2.2), in days.
- S2 Write the campaign yes to launch (mh2.3), in days.
- S3 Write launch to the first measurable win (mh2.4h), in days, or "none yet".
- S4 Copy the ask ledger counts: testimonials approved, reviews won and average rating, referrals asked, referred deals opened.
- S5 Write whether a next step opened (yes, no, open) and the objective result (met, missed by how much, not countable).

## The board

| Run | Start to campaign yes (days) | Campaign yes to launch (days) | Launch to first win (days) | Testimonials | Reviews (avg) | Referrals asked | Referred customers | Next step | Objective |
|---|---|---|---|---|---|---|---|---|---|

## Output
- one new row in this file, and the same row in `docs/clients/<slug>/sh2/post.md`

## Exit
- Every day count ties to a Step log row (`ledger`).
- The ask counts match `asks.md`.
- The objective cell matches `post.md` Results.
