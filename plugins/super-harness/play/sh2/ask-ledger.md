# SH2 device: The ask ledger

Serves: `objective.md`, both lines. Counts every testimonial, review and referral ask, so proof and the
next client are worked on from the first win, feeding the short term rates and the long term
pipeline.
Runs in: any mode with SH2, solo or combo. Opened at SH2 mh3.3a, used at mh3.3 and mh3.4, read at each
mh3.2 follow up, counted at mh4.1. Entry: the first metric over target, or launch day if it lands well.
Agent: writer `marketer` · checkers `critic`, `ledger` (the counts at mh4.1)
Skills: `small-business:review-reputation` (unverified)
STOP: none (anything public waits for the mh3.3 STOP)

## Input
- `docs/clients/<slug>/sh2/followups.md` (the first win and its date)
- `testimonial.md`, `reviews.md`, `referrals.md`; the CRM record

## Do
- K1 Open the ledger at the first win: one row for the testimonial ask, one for the review ask.
- K2 Add a row per ask: testimonial, review (one row per batch sent), audience referral, buyer referral.
- K3 Fill the asked and followed up dates; follow up once, 7 days after the ask.
- K4 Write the result: yes, no, no answer, and the link when it's public.
- K5 At each follow up, write the review count, the average rating and the median reply time.
- K6 At mh4.1, count asks sent, testimonials approved, reviews won and the average rating, referred deals opened.

## The ledger

| Ask | For (client or firm) | Who | Intro by | Terms or reason | Asked | Followed up | Result |
|---|---|---|---|---|---|---|---|

## Output
- `docs/clients/<slug>/sh2/asks.md`

## Exit
- mh3 doesn't close with zero asks.
- The first ask's date is within 7 days of the first win; none saved for day 90 when an earlier win is on record.
- Every review row went to every customer in its batch, with no incentive ([outbound-compliance.md](outbound-compliance.md), Testimonials and reviews).
- The mh4.1 counts tie to the rows (`ledger`).
