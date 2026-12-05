# SH4 mh4.4 Edits

Serves: both lines of `objective.md`. Short term: the next quarter starts with the fixes for what
cost this one. Long term: the client's terms and the play both get better each quarter.
Runs in: every mode with SH4, every quarter. Entry: SH4 mh4.1 to mh4.3 written.
Agent: writer `scout` (the diffs, in the run folder) · checker `critic` · gatekeeper: the main
session applies what's approved
Skills: `recap`
STOP: mh4.4d the client signs any change to their support terms, as a written amendment;
mh4.4e the builder approves edits to `health.md`, the company mod and the play

## Input
- `<run>/sh4/quarters/YYYY-QN.md`, `handover.md`, `health.md`, the company mod, the SH4 step
  files, [../rules.md](../rules.md)

## Do
- SH4 mh4.4a Write each fix as a diff, by landing place: the client's support terms
  (`handover.md` § Terms, a contract amendment), `health.md`, the company mod, or the play.
- SH4 mh4.4b Grep every agent and skill file for the opposite instruction to each play diff
  ([rule 36](../rules.md)); write the result under the diff.
- SH4 mh4.4c Route each `health.md` band change to the builder's STOP (mh4.4e); never apply it here.
- SH4 mh4.4d Write the client's STOP packet and recap: each support term change as a written
  amendment. It reaches the client only on the firm owner's send.
- SH4 mh4.4e Write the builder's STOP packet and recap: the `health.md`, mod and play diffs.
- SH4 mh4.4f The gatekeeper applies only what each STOP approved and records the approver and date.
- SH4 mh4.4g Hand back to SH4 mh2 for the next month.

## Output
- `<run>/sh4/quarters/YYYY-QN.md` § Edits: each diff, its landing place, its verdict, approver and date
- `<run>/stop-sh4-mh4.4d-YYYY-QN.md`, `stop-sh4-mh4.4e-YYYY-QN.md` and their recaps
- the applied edits: `handover.md`, `health.md`, the company mod, the play files, each as approved

## Exit
- every root cause has a diff or a line on why not
- no support term changes without the client's signed amendment; no `health.md`, mod or play edit
  without the builder's dated yes; the writer applies nothing
- the rule 36 grep result is written under each play diff
