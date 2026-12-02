# SH3 mh4.3 Root cause

Serves: both lines of `objective.md`. Short term: each fail point that hurt the 90 day
line gets a cause an edit can fix. Long term: the edits that protect the 12 month line fix
causes, not symptoms.
Runs in: every mode with SH3, every quarter, after SH3 mh4.2. Entry: the fail point log.
Agent: writer `operator`, using the `observer` method · checker `critic`
Skills: `observe` (the method only: evidence, never the symptom)
STOP: none

## Input
- `<run>/sh3/quarters/YYYY-QN.md` § Fail points; the files each row cites

## Do
- SH3 mh4.3a Write one root cause per row, one line, as one of: a missing input, a wrong
  assumption, a skipped check, a governance gap, an outside dependency.
- SH3 mh4.3b Cite the evidence for it by path and date.
- SH3 mh4.3c Mark where the fix belongs: the client's company (their governance, cadence, comp,
  mod) or the play (`docs/sh/sh3/` or the base). A lesson that holds for every company goes to
  the play.

## Output
- the Root cause column of the fail point log, each with its evidence and where the fix belongs

## Exit
- `critic` rejects a root cause that restates the symptom, a cause with no evidence path, a
  cause outside the five kinds, and a lesson filed in the wrong place
