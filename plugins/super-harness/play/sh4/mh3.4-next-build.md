# SH4 mh3.4 Next build

Serves: both lines of the next run's `objective.md`, by starting it from this run's numbers and
requests instead of a cold discovery.
Runs in: every mode with SH4, when SH4 mh3.2 names a candidate. Entry: an
`<run>/sh4/expansion-*.md` with one candidate named.
Agent: writer `scout` · checker `critic`
Skills: `crm-setup` (the next touch on the same record; the main session calls it) · `recap`
STOP: the builder opens the next run at UH0.0

## Input
- the latest `expansion-*.md`, `account.md`, `run.md`, `objective.md`; the last SH1 `upskill.md`
- the client's CRM record ([../uh/uh0.1-crm.md](../uh/uh0.1-crm.md))

## Do
- SH4 mh3.4a Quote the last SH1 mh4.4 closed date from `run.md` when SH1 ran ([rule 28](../rules.md)).
- SH4 mh3.4b Mark the brief blocked by rule 28 when that mh4.4 is still open.
- SH4 mh3.4c Write the brief: the named candidate, the line it moves, its source rows, its lane
  or the harness it adds.
- SH4 mh3.4d Write what the next run reuses: the CRM record, the profile (UH0.0 refreshes it),
  discovery (only the new add-on, [rule 37](../rules.md)), the picked look, and the as-built
  canvas version as the next design's start ([rule 39](../rules.md)).
- SH4 mh3.4e Draft the next objective's lines from this run's readings, marked for UH0.2.
- SH4 mh3.4f Log the next touch on the same CRM record with `crm-setup`; never a second record.
- SH4 mh3.4g Write the STOP packet and recap.
- SH4 mh3.4h Write the next run's folder and its first step, UH0.0, into `run.md` on the builder's yes.

## Output
- `<run>/sh4/next-build-YYYY-MM-DD.md`: § Rule 28, § Brief, § Reused, § Draft objective
- `<run>/stop-sh4-mh3.4-YYYY-MM-DD.md` and its recap; the CRM next touch; the next run's link in `run.md`

## Exit
- the SH1 mh4.4 closed date is quoted, or the brief is marked blocked by rule 28
- the brief names one candidate and one objective line
- § Reused names the CRM record, the profile, the add-on and the canvas version by path
- the draft objective is marked for UH0.2, not agreed
- no second CRM record exists for the client
