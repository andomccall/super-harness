# SH2 mh2.4 Follow up

Serves: `objective.md`, both lines. Reads the funnel at 30, 60 and 90 days so the short term
number is steered while there's time, and drafts the phase 2 offer that carries the long term one.
Runs in: any mode with SH2, solo or combo. Entry: launch day (mh2.3 shipped).
Agent: writer `marketer` · checkers `critic`, `ledger` (every rate and number), `compliance` (every message, rule 47)
Skills: `schedule` or the scheduled tasks connector's `create_scheduled_task`, for the routine
STOP: none (the firm owner sends each follow up; setting the routine is a standing config change, so the firm owner says yes first)

## Input
- `docs/clients/<slug>/sh2/funnel-sheet.md`, `timeline.md` (metrics), `capture.md`, `playbook.md`, `delivered.md`
- the client's CRM counts and timestamps, read through the system of record in `discovery-addon.md`

## Do
- mh2.4a On launch day, write the three follow up dates into `followups.md`. On the firm owner's yes, set one routine that drafts each follow up into the run folder on its date. Until the mechanism is proven in a dry run, also put the three dates on the firm owner's calendar as the fallback.
- mh2.4b At days 30, 60 and 90, write each metric and each funnel rate: target, actual, source, what moved, what didn't, one next action.
- mh2.4c Write the median lead response time from the CRM's own timestamps against its target.
- mh2.4d At day 60, draft the phase 2 offer from the results, priced at its next proposal STOP from SH1 mh1.3b ([../sh1/mh1.3-proposal.md](../sh1/mh1.3-proposal.md)). When SH4 runs, the offer is a candidate at SH4 mh3.2 and reaches the client only through SH4 mh3.4 and a new run at UH0.0, priced inside the tier by amendment (SH1 mh1.3b7). A new site or full reskin not asked for at intake is sold here ([SH1 mh1.2a3](../sh1/mh1.2-concept.md)).
- mh2.4e Write each playbook stage's real rate against its target, each seller's rates from mh3.4 once they work leads. Name the weakest stage and rework its script first: a new `playbook.md` version (mh1.3i), and its lessons marked stale for a retrain (mh3.2h).
- mh2.4f Read the ask ledger's review count, average rating and median reply time at each follow up.

- mh2.4g When the client's buyers renew, reorder or come back for service, set up [buyer renewals](buyer-renewals.md) br1 to br7 in the client's CRM.
- mh2.4h At the first measurable win (or launch day if it lands well), open [testimonial and reviews](proof-testimonial-reviews.md) tr1 to tr5, its STOP included.
- mh2.4i With a win on the record (tr1 opened), run [referral](referral.md) rf1 to rf4.

## Output
- `<run>/sh2/buyer-renewals.md` (mh2.4g, when buyers renew)
- `docs/clients/<slug>/sh2/followups.md` (the dates, the routine's name and where it runs, and the 30, 60 and 90 day notes)
- `docs/clients/<slug>/sh2/phase2-offer.md`
- from mh2.4h and mh2.4i: `testimonial.md`, `reviews.md`, `referrals.md`, `asks.md`, and the testimonial STOP's `stop-mh2.4h.md` (each device's own Output)

## Exit
- when buyers renew, `buyer-renewals.md` passes its own Exit lines
- The three dates are in the run folder and the routine (or the fallback) is named.
- Every number has a source and a counting method; no follow up skips a funnel rate.
- Response time comes from CRM timestamps, or says it was counted by hand and why.
- The phase 2 offer is drafted by day 60, with no price before its proposal STOP.
- The weakest playbook stage is named with its rework and the new script version.
- mh2 doesn't close with zero asks in `asks.md` ([rule 25](../rules.md)); the testimonial and referral devices pass their own Exit lines.
