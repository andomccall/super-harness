# SH3 The MIC page

Serves: both lines of `objective.md`. Short term: the owner reads the 90 day line once
a month on one page and makes the one decision it needs. Long term: three MIC pages a quarter
hand SH3 mh4 a sourced record of pace against the 12 month line.
Runs in: every mode with SH3, every month from the first MIC. Entry: the trigger in
[triggers.md](triggers.md); SH3 mh3.1 to mh3.4 written for the month.
Agent: writer `operator` · checkers `ledger` (every figure), `critic` (the decision)
Skills: `small-business:business-pulse` (unverified until SH3 mh1.0f)
STOP: none; the owner makes the month's one decision at the MIC

The four mh3 steps roll into one page for the Monthly Initiative Checkpoint (SH3 mh2.2b).

## Input
- `<run>/sh3/months/YYYY-MM.md` § Close, People, Compliance, Pipeline
- `objective.md`; `okrs.md` once approved; the OMI score line from the last check
- the picked look ([UH0.7](../uh/uh0.7-design.md)), when the page is shown as more than the file

## Do
- SH3 mic1 Write the page in this order: the objective lines and pace against each; the closed
  month against the budget and each channel goal (or the named baseline); runway in weeks;
  the sales funnel beside the talent funnel; training completions and certifications;
  referrals from customers and from the team; people in and out; what's due in 60 days; the
  pipeline; the OMI line and whether the next letter's bar is open ([omi.md](omi.md), omi6).
- SH3 mic2 End on the one decision the owner needs to make this month, with a default.
- SH3 mic3 Write the page from what's closed. A missing number reads `[not closed: why]`; the
  MIC is never skipped for it.
- SH3 mic4 After the MIC, log the decision and the OMI check in the MIC decision log.

## Output
- `<run>/sh3/months/YYYY-MM.md` § MIC page
- the line in `logs/mic.md`: date, the decision, the OMI check

## Exit
- `ledger` rejects a figure on the page that doesn't match its section of the month's file,
  and a funnel rate that differs from its source
- `critic` rejects a page with no decision or more than one, a decision with no default, and a
  page that drops an objective line
