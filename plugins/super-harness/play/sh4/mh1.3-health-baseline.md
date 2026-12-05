# SH4 mh1.3 Health baseline

Serves: both lines of `objective.md`. Short term: a slip in use or speed shows in the first
month's read, while the 90 day line can still be saved. Long term: the renewal is argued from
the term's numbers, not from memory.
Runs in: every mode with SH4. Entry: SH4 mh1.2 written, § Access granted for each source used.
Agent: writer `operator` · checker `ledger`
Skills: `speed-test` (when SH1 delivered a web app and `sweep.md` is over 30 days old)
STOP: none

## Input
- `<run>/sh4/account.md`, `objective.md`; SH1 `sweep.md` (mh4.1) when it exists
- the live app's usage and error logs, the client's CRM, the MIC pages when SH3 runs

## Do
- SH4 mh1.3a Pick at most five signals, each tied to an objective line or to use: weekly active
  users, the core action count, errors a week, the speed budget, support requests a month.
- SH4 mh1.3b Write each signal's baseline with its source and how it's counted.
- SH4 mh1.3c Write each signal's green, yellow and red bands, each a number.
- SH4 mh1.3d Take the speed numbers from `sweep.md` when it's under 30 days old; else run
  `speed-test` on the live domain.
- SH4 mh1.3e Write the month color rule: red when any signal is red; yellow when two or more are
  yellow; else green ([FIRM] default).
- SH4 mh1.3f Write the save plan trigger: a red month, or a second yellow month in a row.

## Output
- `<run>/sh4/health.md`: § Signals (baseline, source, bands), § Month color, § Save plan trigger

## Exit
- no more than five signals; each ties to an objective line or to use, in one line
- every baseline has a source and a counting method (`ledger`)
- every band is a number, never "low" or "high"
- the color rule and the trigger are each written once, here
