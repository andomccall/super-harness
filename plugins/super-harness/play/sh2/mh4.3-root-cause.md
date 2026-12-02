# SH2 mh4.3 Root cause

Serves: `objective.md`, the short term line (of the next run). Names why each fail point happened, so the fix lands in the template
and the next run's short term number isn't lost the same way.
Runs in: any mode with SH2, solo or combo. Entry: the fail point log written (mh4.2).
Agent: writer `marketer` · checker `critic`
Skills: none
STOP: none

## Input
- `docs/clients/<slug>/sh2/post.md` (Results and Fail points)
- the step files in `docs/sh/sh2/` that each row names

## Do
- mh4.3a Write one root cause per row, as one of: a missing input, a wrong assumption, a skipped check, an outside dependency.
- mh4.3b Name the step file and line where the check that would have caught it belongs, or say it was there and was skipped.
- mh4.3c Mark each root cause base (holds for every company) or mod (only this client).

## Output
- `docs/clients/<slug>/sh2/post.md`, the Root cause column filled

## Exit
- Every row has a root cause of one of the four kinds.
- No root cause restates the symptom.
- Every row names a step file and is marked base or mod.
