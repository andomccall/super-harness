# SH2 mh3.4 First live leads

Serves: `objective.md`, the short term line. Puts certified sellers on live leads and reads their
first two weeks stage by stage, so a weak stage is retrained in days, not found at day 90.
Runs in: any mode with SH2, solo or combo, for each seller as they certify. Entry: a pass row in
`certifications.md` (mh3.3).
Agent: writer `marketer` · checkers `ledger` (every rate against the CRM's counts), `critic`
Skills: `funnel-sheet` (the method, for the rates)
STOP: none (assigning leads in the CRM is the client owner's or admin's click; the agent drafts the assignment)

## Input
- `docs/clients/<slug>/sh2/certifications.md`, `funnel-sheet.md` (the stage rates), `playbook.md`, `lessons.md` (the retrain lessons), `capture.md`
- the client's CRM counts and timestamps per seller, read through the system of record in `discovery-addon.md`

## Do
- mh3.4a Until a seller has a pass row in `certifications.md`, only the client owner, or someone already certified, works leads ([rule 32](../rules.md), [mh3.3](mh3.3-certification.md)).
- mh3.4b Draft each certified seller's assignment in the CRM: the lead sources, the count per week, the view they work from. The owner or admin makes it.
- mh3.4c For the first two weeks, score each seller stage by stage against the funnel sheet's rates (reach to reply, lead to qualified, qualified to presented, close rate), from the CRM's own counts.
- mh3.4d A stage under its rate: assign that stage's script lesson (mh3.2c) and a role play re-score on it before more leads reach that seller at that stage.
- mh3.4e At the end of week two, write one line per seller: on rate, retrained, or held (back to mh3.3).
- mh3.4f Hand each seller's stage rates to the next mh2.4 follow up's playbook read (mh2.4e).

## Output
- `docs/clients/<slug>/sh2/live-leads.md` (each seller: the assignment, the two weeks by stage against the funnel sheet, each retrain and its date, the week two line)

## Exit
- No lead is assigned to a person without a pass row in `certifications.md`.
- Every seller's two weeks are scored by stage from CRM counts, with the math shown (`ledger`).
- Every stage under its rate has a retrain lesson and a re-score, dated.
- Every seller has a week two line: on rate, retrained or held.
- Nothing was assigned, sent or dialed by the agent.
