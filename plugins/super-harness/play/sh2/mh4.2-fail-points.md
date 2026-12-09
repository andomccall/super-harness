# SH2 mh4.2 Fail points

Serves: `objective.md`, the short term line (of the next run). Lists what broke or slowed the run, so the next run reaches its short
term number with fewer lost days.
Runs in: any mode with SH2, solo or combo. Entry: `post.md` Results written (mh4.1).
Agent: writer `marketer`, using the `observer` agent's method on the run's residue · checker `critic`
Skills: `observe` (the method only, scoped to this run)
STOP: none

## Input
- the run folder's `sh2/` (`<run>/sh2/`, wherever [UH0.1h](../uh/uh0.1-crm.md) puts the run; every file and its git history)
- `run.md` § Open questions, `overrides.md`; the fail point rows seeded at mh1 with the run's known risks
- `post.md` Results

## Do
- mh4.2a Write one row per thing that broke or slowed: the step label, what happened, the date, what it cost (days, money, trust).
- mh4.2b Add every missed date from `timeline.md` as a row.
- mh4.2c Add every skipped STOP from `overrides.md` as a row, with what stayed locked.
- mh4.2d Leave the root cause and edit columns blank; mh4.3 and mh4.4 fill them.

## The fail point log

| # | Step label | What happened | Date | Cost | Root cause | Edit | Status |
|---|---|---|---|---|---|---|---|

## Output
- `docs/clients/<slug>/sh2/post.md`, Fail points section (the log above)

## Exit
- Every missed timeline date and every skipped STOP has a row.
- Every row has a step label, a date and a cost.
- No row is a fallback ("if it hits") that skips a STOP.
