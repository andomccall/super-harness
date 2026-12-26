# SH1 mh4.3 Post mortem

Serves: the long term line in `objective.md`. Reads the run against its own objective lines and costs, so the next
build for this client reaches its 90 day line faster and the play stops relearning the same lesson.
Runs in: every mode with SH1. Entry: mh4.2 done, and this build's true-up written ([trueup](../uh/trueup.md): `trueup.md`, its script "ok", every lane read or an `overrides.md` line for the one that wasn't).
Agent: writer `observer` · checker `critic`, and `ledger` on what it cost
Skills: `observe`
STOP: none (the builder approves rules at mh4.4)

This is [SH4](../sh4/README.md) mh4.1 at the close. Each quarter after, that step logs as "The process" instead.

## Input
- `run.md`, `objective.md`, `plan.md`, `walkthrough.md`, `live-vs-design.md`, `sweep.md`,
  `security.md`, `trueup.md` (§ Outstanding, § Leaks), the repo's git log and PRs, the session transcripts, the feedback memories

## Do: what broke (mh4.3a)
- mh4.3a1 List every incident, revert, failed deploy and verb missed live, each with its date and source.
- mh4.3a1b List every ask the true-up marked missed, each with its leak.
- mh4.3a2 Name the root cause of each in one line, the step that should have caught it, by its Step log label (with its item for mh3, `mh3.1 E3`), and the checker that passed it. No step covers it: `none` in both.

## Do: what it cost (mh4.3b)
- mh4.3b1 Count the days: Discovery to signature, signature to live, live to mh4.4.
- mh4.3b2 Total the spend against each cap, from the billing pages.
- mh4.3b3 Count the walkthrough changes, the verb misses found live, the drift fixed at mh4.1.
- mh4.3b4 Read the objective lines today against their baselines.

## Do: what got learned twice (mh4.3c)
- mh4.3c1 Run `observe` across this run's residue: git churn, feedback memories, transcripts.
- mh4.3c2 List every lesson that was already a rule, a memory or a gotcha, and was broken anyway.
- mh4.3c3 For each, name why the rule didn't hold: not read, not testable, in the wrong file.

## Output
- `sh1-post.md` in the run folder: § What broke (one table, first in the section: Date, What broke, Source, Step, Checker, Cause; a missed ask has its T id in Source and its leak in Cause), § What it cost (the numbers the scoreboard
  row needs), § Learned twice, § Objective today

| Date | What broke | Source | Step | Checker | Cause |
|---|---|---|---|---|---|
| 2027-02-02 | export dropped the last page | PR 61 | mh3.1 E3 | review | tested on one page of rows |
| 2027-02-04 | no way to undo a send | T-014 | none | none | no step lists undo |

## Exit
- every incident has a date, a source, its root cause, the step that should have caught it and the checker that passed it, or `none`
- every missed ask in `trueup.md` is in § What broke with its leak
- every number ties to a source (`ledger`): git dates, billing pages, the change log
- the objective section reads each line today against its baseline
- every learned twice item names why the existing rule didn't hold
