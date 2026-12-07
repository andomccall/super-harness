# SH3 mh4.1 OMI re-score

Serves: both lines of `objective.md`. Short term: at the first QCA, the owner sees
whether the 90 day line was met and what GCCO gained. Long term: each quarter tests whether
the company can carry the 12 month target, headcount included, before it hires for it.
Runs in: every mode with SH3, every quarter. Entry: the trigger in [triggers.md](triggers.md)
(the week before the QCA); the quarter's three MIC pages.
Agent: writer `operator` · checker `ledger`
Skills: `omi-score`
STOP: none (the QCA's approvals are at SH3 mh4.4)

## Input
- `<run>/sh3/months/` (the quarter's three months); `omi-baseline.md`; last quarter's file
- `okrs.md` (target, channel goals, budget, headcount plan) once approved; `objective.md`
- the Build Hub when SH1 runs here; SH2's results when SH2 runs

## Do
- SH3 mh4.1a Re-score each introduced letter against its checklist, beside the baseline and last
  quarter ([omi.md](omi.md)). A letter whose score fell is a fail point for SH3 mh4.2.
- SH3 mh4.1b Check the bar (omi5). If it's open, the next letter comes in at this QCA.
- SH3 mh4.1c Model the scale question from real numbers: if the year's target needs more
  headcount, can operations, the back end and cash carry it? A hire the budget and the 13-week
  forecast can't fund is flagged, never recommended.
- SH3 mh4.1d Read pace against each objective line and each channel goal.
- SH3 mh4.1e Re-read the unit economics for the quarter (ue7), beside last quarter and the baseline.

- SH3 mh4.1f Re-test the changed SOPs and add the next ones from the ranked list ([SOP library](sop-library.md) sop5).
- SH3 mh4.1g Re-check stack security ([stack security](stack-security.md) ss6) and list what changed.
- SH3 mh4.1h Re-read legal and risk for the quarter ([legal and risk](legal-risk.md) lr7) and list what changed.

## Output
- the quarter's re-read in `<run>/sh3/legal-risk.md` (SH3 mh4.1h)
- the quarter's re-check in `<run>/sh3/stack-security.md` (SH3 mh4.1g)
- the quarter's re-read in `<run>/sh3/unit-economics.md` (SH3 mh4.1e)
- `<run>/sh3/quarters/YYYY-QN.md` § Re-score: the score line, each item with evidence, the
  bar's verdict, the headcount model, pace on each objective line

## Exit
- the quarter's legal and risk re-read lists what changed
- the quarter's stack security re-check lists what changed
- every SOP whose tool, step or owner changed this quarter was re-tested, with the date and tester (sop5)
- the quarter's unit economics re-read ties to its sources (`ledger`)
- `ledger` rejects per [omi.md](omi.md), and a headcount model figure that doesn't tie to the
  MIC pages, the budget and the money map
- a hire recommended that the forecast can't fund
