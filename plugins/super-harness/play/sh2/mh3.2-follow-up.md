# SH2 mh3.2 Follow up

Serves: `objective.md`, both lines. Reads the funnel at 30, 60 and 90 days so the short term
number is steered while there's time, and drafts the phase 2 offer that carries the long term one.
Runs in: any mode with SH2, solo or combo. Entry: launch day (mh3.1 shipped).
Agent: writer `marketer` · checkers `critic`, `ledger` (every rate and number), `compliance` (every message, rule 47)
Skills: `schedule` or the scheduled tasks connector's `create_scheduled_task`, for the routine
STOP: none (the firm owner sends each follow up; setting the routine is a standing config change, so the firm owner says yes first)

## Input
- `docs/clients/<slug>/sh2/funnel-sheet.md`, `timeline.md` (metrics), `capture.md`, `playbook.md`, `delivered.md`
- the client's CRM counts and timestamps, read through the system of record in `discovery-addon.md`

## Do
- mh3.2a On launch day, write the three follow up dates into `followups.md`. On the firm owner's yes, set one routine that drafts each follow up into the run folder on its date. Until the mechanism is proven in a dry run, also put the three dates on the firm owner's calendar as the fallback.
- mh3.2b At days 30, 60 and 90, write each metric and each funnel rate: target, actual, source, what moved, what didn't, one next action.
- mh3.2c Write the median lead response time from the CRM's own timestamps against its target.
- mh3.2d At day 60, draft the phase 2 offer from the results, priced at its next proposal STOP from SH1 mh1.3b ([../sh1/mh1.3-proposal.md](../sh1/mh1.3-proposal.md)). When SH4 runs, the offer is a candidate at SH4 mh3.2 and reaches the client only through SH4 mh3.4 and a new run at UH0.0, priced inside the tier by amendment (mh1.3b7). A new site or full reskin not asked for at intake is sold here ([SH1 mh1.2a3](../sh1/mh1.2-concept.md)).
- mh3.2e Write each playbook stage's real rate against its target. Name the weakest stage and rework its script first.
- mh3.2f Read the ask ledger's review count, average rating and median reply time at each follow up.

- mh3.2g When the client's buyers renew, reorder or come back for service, set up [buyer renewals](buyer-renewals.md) br1 to br7 in the client's CRM.
## Output
- `<run>/sh2/buyer-renewals.md` (mh3.2g, when buyers renew)
- `docs/clients/<slug>/sh2/followups.md` (the dates, the routine's name and where it runs, and the 30, 60 and 90 day notes)
- `docs/clients/<slug>/sh2/phase2-offer.md`

## Exit
- when buyers renew, `buyer-renewals.md` passes its own Exit lines
- The three dates are in the run folder and the routine (or the fallback) is named.
- Every number has a source and a counting method; no follow up skips a funnel rate.
- Response time comes from CRM timestamps, or says it was counted by hand and why.
- The phase 2 offer is drafted by day 60, with no price before its proposal STOP.
- The weakest playbook stage is named with its rework.
