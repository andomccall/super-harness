# SH2 device: The sales scoreboard

Serves: `objective.md`, the long term line (the firm's). One row per SH2 run, so each run's sale is measured the same way and
the play learns how the firm wins work, not just how campaigns perform.
Runs in: any mode with SH2, solo or combo. A row is added at SH2 mh4.1c; the play's own mh4 reads the
whole board ([../uh/play-mh4.md](../uh/play-mh4.md)). Entry: `post.md` Results written.
Agent: writer `marketer` · checker `ledger` (every cell against the CRM's phase dates and the billing record)
Skills: `crm-setup` (reading the phase dates)
STOP: none

## Input
- the firm's CRM record's phase dates ([../uh/uh0.1-crm.md](../uh/uh0.1-crm.md))
- the firm's billing tool; `docs/clients/<slug>/sh2/asks.md`, `post.md`

## Do
- S1 Write first contact to Contract signed, in days, from the phase dates.
- S2 Write Proposal sent to Contract signed, in days, or the Lost reason code.
- S3 Write Contract signed to Payment received, in days, from the billing record.
- S4 Copy the ask ledger counts: testimonials approved, reviews won and average rating, referrals asked, referred deals opened.
- S5 Write renewed or phase 2 (yes, no, open) and the objective result (met, missed by how much, not countable).

## The board

| Client | Contact to signed (days) | Proposal to signed (days) | Signed to paid (days) | Testimonials | Reviews (avg) | Referrals asked | Referred deals | Renewed | Objective | Lost reason |
|---|---|---|---|---|---|---|---|---|---|---|

## Output
- one new row in this file, and the same row in `docs/clients/<slug>/sh2/post.md`

## Exit
- Every day count ties to a CRM phase date or the billing record (`ledger`).
- The ask counts match `asks.md`.
- The objective cell matches `post.md` Results.
