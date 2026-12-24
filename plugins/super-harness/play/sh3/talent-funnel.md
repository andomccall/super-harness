# SH3 The talent funnel

Serves: both lines of `objective.md`. Short term: the seats the 90 day line needs are
filled by a funnel with known rates, not luck. Long term: the headcount plan behind the year
target is worked backward into ads and interviews, the way SH2 works back from the objective.
Runs in: every mode with SH3 that hires, inside SH3 mh3.2b and mh3.2d. Entry: the seat in the
governance table (SH3 mh2.1); the headcount plan (SH3 mh2.4a) once it exists.
Agent: writer `operator` · checkers `ledger` (rates, cost per hire), `critic` (stages,
certification), `compliance` (screening, and every job post and recruiting piece, rule 47).
A sales seat's pay in a job post or recruiting piece comes only from SH2's pay samples
([../sh2/rep-comp.md](../sh2/rep-comp.md) rc8)
Skills: `funnel-sheet` (the method), `small-business:job-post-builder`,
`small-business:hiring-screener` (each unverified until SH3 mh1.0f)
STOP: none; gates: offers and access grants

Hiring, run like the SH2 funnel sheet. Rule 32's one copy (nobody takes live leads before
passing their certification) is [SH2 mh3.3](../sh2/mh3.3-certification.md); for a sales role tf5
reads it, and this file keeps the go-live check for every other role.

## Input
- the applicant tracker, by export path; `governance.md`; `okrs.md` headcount plan

## Do
- SH3 tf1 Lay out the stages: ad, applicants, round 1, round 2, offer, accept, start, 90 days.
- SH3 tf2 Give each stage a rate, an owner and a time limit (how long a candidate waits before
  they hear back). A rate with no data reads `[baseline needed]`.
- SH3 tf3 Put two numbers on top: cost per hire, and 90 day retention.
- SH3 tf4 Work backward from the headcount plan to the ads and interviews each month needs.
- SH3 tf5 Certify before going live. A sales role (anyone who works a lead) certifies at
  [SH2 mh3.3](../sh2/mh3.3-certification.md) and lands in `sh2/certifications.md`; when SH2 isn't
  in the mode, run that step's quiz, role play and STOP here for the seat, its rows in
  `sh3/certifications.md`. Every other role,
  after training (SH3 mh3.2d): a review of real work against the role's SOP, logged with the
  date and the scorer.

## Output
- `<run>/sh3/talent-funnel.md`: stages, rates, owners, time limits, cost per hire, 90 day
  retention, the backward math
- `<run>/sh3/certifications.md`: person, role, script or SOP version, score, scorer, date (sellers
  are in `sh2/certifications.md` when SH2 runs)

## Exit
- `critic` rejects a stage with no rate, owner or time limit, anyone on live leads with no
  passed row in `sh2/certifications.md` ([SH2 mh3.3](../sh2/mh3.3-certification.md)), or in
  `sh3/certifications.md` when SH2 isn't in the mode, and any other role live with no passed row
  in `sh3/certifications.md`
- `ledger` rejects a rate that doesn't tie to the tracker, and backward math that doesn't reach
  the headcount plan
- `compliance` rejects a job post or recruiting piece with no dated read or an open must change (rule 47)
- `compliance` rejects screening that ranks or rejects a candidate on its own
