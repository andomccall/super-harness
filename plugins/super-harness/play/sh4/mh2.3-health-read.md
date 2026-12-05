# SH4 mh2.3 Health read

Serves: both lines of `objective.md`. Short term: the month's read shows whether the 90 day line
is on pace while there's time to act. Long term: the term's monthly reads make the renewal case.
Runs in: every mode with SH4, every month (SH4 mh1.4c). Entry: SH4 mh1.3 written.
Agent: writer `operator` · checker `ledger`
Skills: `speed-test` (when SH1 delivered a web app)
STOP: none

## Input
- `<run>/sh4/health.md`, `support-log.md`, `account.md` § Running costs, `objective.md`
- the same sources each signal's baseline came from, through the access in `account.md`; the
  MIC page when SH3 runs

## Do
- SH4 mh2.3a Read each signal from its source the way its baseline was counted; write it beside
  the baseline and last month, with its band.
- SH4 mh2.3b Count the month's support log: requests by type, median first reply, late replies, repeats.
- SH4 mh2.3c Read each running cost from its billing page against its cap.
- SH4 mh2.3d Read each objective line today against its baseline and the pace it needs.
- SH4 mh2.3e Name the month's color by `health.md` § Month color.
- SH4 mh2.3f Name whether `health.md` § Save plan trigger fired.

## Output
- `<run>/sh4/months/YYYY-MM.md` § Health: each signal, the support counts, the costs, the
  objective lines, the color, the trigger

## Exit
- every number ties to its source and matches the baseline's counting method (`ledger`)
- the support counts tie to the log's rows
- a cost over 80 percent of its cap is named with the billing URL
- the color and the trigger follow `health.md` exactly
