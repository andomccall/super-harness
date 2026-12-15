---
name: omi-score
description: "Score a company's OMI (org management index): each introduced GCCO letter 0 to 100 against its checklist, the OMI as their average, and whether the next letter may come in. Use at SH3 mh1.4 (baseline), each SH3 mh4.1 quarterly re-score, or when the operator asks \"what's the OMI\", \"score GCCO\", or \"can we add the next letter\"."
---

# OMI score

Rule (the only copy): `${CLAUDE_PLUGIN_ROOT}/play/sh3/omi.md`. Checklists: the SH3 mh2 step files.

## Do
1. Read `omi.md` and each introduced letter's checklist in its step file.
2. Score each checklist item met or not met, with evidence (a file, a calendar entry, a decision
   log line). All or nothing per item unless the run's `run.md` records a different rule.
3. Letter score = items met x the item's share. Record letters not yet introduced for the gap,
   but leave them out of the average.
4. OMI = the average of introduced letters. Write it as `OMI <n> (<letter> <n>; <k> of 4 introduced)`.
5. Apply the next-letter rule from `omi.md` (omi5); don't restate it.

## Output
`omi-baseline.md` (mh1.4) or `omi-<quarter>.md` (mh4.1) in the run folder.

## Exit
- every item has evidence or "none found"
- the arithmetic ties (`ledger`)
- the next-letter verdict is stated: go or wait, with the reason
