# SH3 OMI, the org management index

Serves: both lines of `objective.md`. Short term: one number says how far GCCO has got,
and which letter is next. Long term: the company can't race through GCCO; the letters already
in stay strong while the new one comes up, so the 12 month target runs on a real operating
system.
Runs in: every mode with SH3: scored at SH3 mh1.4, checked at every MIC, re-scored at SH3 mh4.1.
Entry: the org, money and compliance maps (SH3 mh1.1 to mh1.3).
Agent: writer `operator` · checker `ledger` (re-counts every item)
Skills: `omi-score`
STOP: none here; the owner confirms the baseline at SH3 mh1.4

The one copy of the OMI rule. Every other file links here, never restates it (rule 26).

## Input
- each letter's checklist (the mh2 step files) and the evidence for each item, by path
- the run's `run.md`, for any scoring exception

## Do
- SH3 omi1 Install the letters in this order, one at a time: Cadence (SH3 mh2.2), Governance
  (mh2.1), Compensation (mh2.3), Objectives and key results (mh2.4).
- SH3 omi2 Score each letter 0 to 100 against its checklist. Each item is an equal share.
- SH3 omi3 Score each item all or nothing, unless the run's `run.md` writes otherwise, with who
  decided and the date. An item with no evidence path scores 0.
- SH3 omi4 The OMI is the average of the letters introduced so far. A letter not yet introduced
  doesn't count. With Cadence alone, the OMI is the Cadence score.
- SH3 omi5 Introduce the next letter only when the OMI is at 60 or above and no introduced
  letter is under 40. Never two at once.
- SH3 omi6 Check the bar at every MIC and at SH3 mh4.1; log the result in the MIC decision log.
- SH3 omi7 Keep working every introduced letter. A letter is never finished because the next
  one started.

Worked example: Cadence reaches 70, so the OMI is 70 and Governance comes in at 20. The OMI drops
to 45. Governance has to climb to 50 (Cadence holding at 70) before Compensation comes in.
Cadence 100 and Governance 20 average 60 and still wait, because 20 is under the 40 floor.

## The checklists

Each letter's checklist lives in its step file, numbered, and doubles as that step's done-when:
[Cadence C1 to C11](mh2.2-cadence.md#checklist), [Governance G1 to G3](mh2.1-governance.md#checklist),
[Compensation P1 to P6](mh2.3-compensation.md#checklist),
[Objectives and key results O1 to O5](mh2.4-okrs.md#checklist). Money and compliance health
stay in `money-map.md` and `compliance-calendar.md`; they aren't part of the OMI.

## Output
- the score line in the step's file: `OMI 62 (Cadence 74, Governance 50; 2 of 4 introduced)`
- one row per item: met, evidence path, date

## Exit
- `ledger` rejects a letter score that doesn't match its items, an item met with no evidence
  path, partial credit with no `run.md` line, a letter introduced while omi5 wasn't met, two
  letters introduced at once, and an OMI that averages a letter not yet introduced
