# SH3 mh1.3 Compliance map

Serves: both lines of `objective.md`. Short term: no filing, renewal or deposit inside
the 90 days is missed or a surprise. Long term: the company grows into new hires and new
jurisdictions with every deadline already owned.
Runs in: every mode with SH3. Entry: SH3 mh1.0 done; addendum A3, A4, A7 to A10 in hand or
marked open.
Agent: writer `operator` · checker `compliance`
Skills: `legal:compliance-check`, `operations:compliance-tracking`,
`small-business:tax-season-organizer` (each unverified until SH3 mh1.0f)
STOP: none (the owner confirms it with the baseline at SH3 mh1.4)

## Input
- addendum answers A3 (formation), A4 (tax classification), A7 (contractors), A8 (insurance
  and benefits), A9 (where people live and work), A10 (sales tax)
- `<run>/sh3/org-map.md` for seats and contractors; the compliance picture in
  `<run>/sh3/intake.md` (SH3 mh1.0a3)

## Do
- SH3 mh1.3a List every jurisdiction the company operates and employs in, first. A row that
  depends on an open answer is marked conditional on that addendum item.
- SH3 mh1.3b List every license, registration, permit, filing and renewal, every insurance
  policy (general liability, workers' comp and its audit, auto, professional) and every
  benefits plan with its open enrollment: what it is, who issues it, the due date, who owns it,
  whether it's current. A policy the company doesn't hold is recorded as a gap, never bought.
- SH3 mh1.3c List tax deadlines by jurisdiction: payroll deposits, sales, income, estimated,
  W-2s and 1099s, and mark the ones that don't apply as not applicable, with why.
- SH3 mh1.3d List every contractor with the basis for their classification.
- SH3 mh1.3e Put every dated row on one calendar, each with an owner and a 30 and 7 day reminder.

- SH3 mh1.3f Write the [stack security](stack-security.md) map (ss1 to ss5).
## Output
- `<run>/sh3/stack-security.md` (SH3 mh1.3f)
- `<run>/sh3/compliance-map.md`: jurisdictions, licenses, policies, plans, tax rows, contractors
- `<run>/sh3/compliance-calendar.md`: every deadline, its owner, its reminders

## Exit
- `stack-security.md` passes its own Exit lines
- `compliance` rejects a jurisdiction with no rows, a contractor with no classification basis,
  a policy or filing with no due date or owner, a tax deadline missing for a jurisdiction the
  company employs in, and a row marked not applicable with no reason
- `critic` rejects a calendar row not traceable to the map, and any line that tells the owner
  to go ask someone instead of recording the fact
