# SH3 mh4.2 Fail points

Serves: both lines of `objective.md`. Short term: every miss that cost the 90 day line
time or money is on one log, with what it cost. Long term: the same miss doesn't cost the 12
month line twice.
Runs in: every mode with SH3, every quarter, after SH3 mh4.1. Entry: the re-score written.
Agent: writer `operator` · checkers `critic` (completeness), `ledger` (cost figures)
Skills: none
STOP: none

## Input
- `<run>/sh3/months/` for the quarter; the routine logs from [triggers.md](triggers.md)
- `quarters/YYYY-QN.md` § Re-score (any letter that fell)

## Do
- SH3 mh4.2a Write one row for every thing that broke or slowed this quarter: a missed deadline,
  a close that didn't tie, a meeting that stopped, a seat that sat empty, a missed month, a
  routine that stalled, a letter whose score fell.
- SH3 mh4.2b For each: which step (with its SH3 prefix), what happened, the date, and what it
  cost in days, money, people or trust.
- SH3 mh4.2c Carry last quarter's open rows forward with their status.

| # | Step | What happened | Date | Cost | Root cause | Edit | Approver | Status |
|---|---|---|---|---|---|---|---|---|

## Output
- `<run>/sh3/quarters/YYYY-QN.md` § Fail points: the log, root cause and edit columns left for
  SH3 mh4.3 and mh4.4

## Exit
- `critic` rejects a quarter with a missed trigger, a fallen letter or a gap in the months that
  has no row, a row with no step or no cost, and an open row from last quarter dropped
- `ledger` rejects a money cost that doesn't tie to the close
