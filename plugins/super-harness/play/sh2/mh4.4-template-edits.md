# SH2 mh4.4 Template edits

Serves: `objective.md`, both lines (of the next run). Turns this run's lessons into edits, so
the next client's short and long term lines start from a better play.
Runs in: any mode with SH2, solo or combo. Entry: root causes written (mh4.3).
Agent: writer `marketer` · checker `critic`
Skills: `recap`
STOP: The firm owner approves the diffs.

## Input
- `docs/clients/<slug>/sh2/post.md` (Results, Fail points, Root cause)
- the step and device files in `docs/sh/sh2/`; the company mod `docs/sh/<slug>.md`

## Do
- mh4.4a Write a concrete diff for every base root cause, against the named step or device file in `docs/sh/sh2/`.
- mh4.4b Write a concrete diff for every mod root cause, against `docs/sh/<slug>.md`.
- mh4.4c Add each base diff to the play's own mh4 queue ([../uh/play-mh4.md](../uh/play-mh4.md)), one row each, with the run and the fail point number.
- mh4.4d Check every edited file stays under 100 lines; split one that wouldn't into sub-step files that keep their labels.
- mh4.4e Write the STOP packet (the diffs) and render the recap with `recap` ([../uh/stop-recap.md](../uh/stop-recap.md)).
- mh4.4f Apply the approved diffs only after the firm owner's yes; log rejected ones with their reason.

## Output
- the STOP packet, `stop-mh4.4.md` ([stop recap](../uh/stop-recap.md))
- `docs/clients/<slug>/sh2/post.md`, the Edit and Status columns filled
- rows in `../uh/play-mh4.md`; `stop-mh4.4-recap.m4a`

## Exit
- Every diff cites a fail point or a result by number.
- No client-only lesson in the base files, and no general lesson left only in a mod.
- Every base diff has a row in `play-mh4.md`.
- No edited file passes 100 lines.
- The next SH2 mh1 starts from the edited files.
