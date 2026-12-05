# SH4 mh4.2 Fail points

Serves: both lines of `objective.md`. Short term: the misses that cost this quarter are named
while they can still be fixed for the next one. Long term: the same miss doesn't cost the renewal.
Runs in: every mode with SH4, every quarter. Entry: SH4 mh4.1 written.
Agent: writer `operator` · checker `critic`
Skills: none
STOP: none

## Input
- `<run>/sh4/quarters/YYYY-QN.md` § Results, `support-log.md`, `months/`, `cadence.md` and the
  routine's log; the run's Step log in `run.md`; [../lessons.md](../lessons.md)

## Do
- SH4 mh4.2a List each miss: a late reply, a repeat fix, a red or yellow month, a missed or late
  trigger, a renewal drafted late, an ask never sent, a change fixed as support.
- SH4 mh4.2b Give each its date, its source row and the SH4 step where it happened.
- SH4 mh4.2c Read the Step log for SH4 rows with no checker verdict or a wrong writer; add each.
- SH4 mh4.2d Mark each miss that's already in `lessons.md` as a repeat, with its id.

## Output
- `<run>/sh4/quarters/YYYY-QN.md` § Fail points

## Exit
- every miss has a date, a source and a step label
- every repeat names its `lessons.md` id
- a quarter with no misses says so, with the counts that show it
