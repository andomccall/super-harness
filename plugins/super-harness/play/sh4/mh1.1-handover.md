# SH4 mh1.1 Handover

Serves: both lines of `objective.md`. Short term: the client knows who answers, how fast and
what's covered from day one, so a problem in the first 90 days costs hours, not a week. Long
term: support lands in one log the renewal and the next build are read from.
Runs in: every mode with SH4. Entry: the run's first delivery is live ([README](README.md)
§ Where SH4 starts).
Agent: writer `scout` · checker `critic`
Skills: `recap`
STOP: the builder sets the support terms the contract leaves open; gate: the handover note
reaches the client only on the firm owner's send

## Input
- the signed contract (`contract.md`, `sh2/contract.md` or `sh3/contract.md`), `run.md`, `objective.md`
- [SH1 mh1.3b2 and mh1.3b6](../sh1/mh1.3-proposal.md) (the term start, support); the company mod

## Do
- SH4 mh1.1a Quote the contract's § 4b Support and renewal, clause by clause.
- SH4 mh1.1b Mark each term the contract leaves open `[FIRM]` with mh1.3b6's default beside it.
- SH4 mh1.1c Name the one channel requests come in by: the portal's call items when the client
  has a seat, else one email address the main session reads. Never a personal phone.
- SH4 mh1.1d Name who answers (the firm owner, or the person the mod names) and the first reply target in
  business hours, from the contract; else mark it `[FIRM]` with a 1 business day default.
- SH4 mh1.1e Write what's out of scope: anything the contract doesn't cover. A new function is a
  next build (mh3.2), never a support fix.
- SH4 mh1.1f Write the term's start, as mh1.3b2 sets it, and its end date.
- SH4 mh1.1g Write the STOP packet and recap: every `[FIRM]` mark in one batch with its default.
- SH4 mh1.1h After the builder's yes, draft the client's note from a to f in plain words, one screen long.

## Output
- `<run>/sh4/handover.md`: § Terms, § Channel, § Who answers, § Out of scope, § Term dates,
  § Note to the client
- `<run>/stop-sh4-mh1.1.md` and `stop-sh4-mh1.1-recap.m4a`

## Exit
- every term quotes its contract clause, or carries the builder's dated answer from the STOP
- one channel, one person and one reply target are named
- the term's start and end are dates, the start as mh1.3b2 sets it
- the note has no `[FIRM]` mark and no price, and is dated after the builder's yes
- the note isn't marked sent without the firm owner's send logged
