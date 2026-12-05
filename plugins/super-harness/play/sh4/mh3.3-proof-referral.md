# SH4 mh3.3 Proof and referral

Serves: the long term line of `objective.md` only indirectly: this step mainly serves the firm's own
pipeline, by turning a client whose results are on the record into the next client.
Runs in: every mode with SH4, after an objective line is met or a term ends with the client still
active. Entry: a met line in `months/`, or a term end date in `handover.md` passed with the client active.
Agent: writer `marketer` · checkers `critic`, `compliance` (16 CFR 255 on any testimonial)
Skills: `crm-setup` (each referred buyer; the main session calls it) · `recap`
STOP: the client approves anything public about them, word for word, before it's used

## Input
- `<run>/sh4/months/`, `renewal-*.md`, the CRM record, the signed contract (consent for proof)
- `sh2/asks.md` when SH2 runs ([../sh2/ask-ledger.md](../sh2/ask-ledger.md)), read only

## Do
- SH4 mh3.3a Read `sh2/asks.md` when it exists; never ask again what SH2 mh3.3 or mh3.4 asked.
- SH4 mh3.3b Draft the firm's case study ask: the client's result in numbers, before and
  after, with their name only if they agree.
- SH4 mh3.3c Draft the buyer's referral ask as [SH2 mh3.4b](../sh2/mh3.4-referral.md) sets it:
  named organizations, no fee, no bonus, only after a win.
- SH4 mh3.3d Log each ask in this step's table, followed up as the ask ledger's K3 sets it ([../sh2/ask-ledger.md](../sh2/ask-ledger.md)).
- SH4 mh3.3e Add each referred buyer who replied to the firm's CRM at Prospect, source the
  referrer, with `crm-setup` ([../uh/uh0.1-crm.md](../uh/uh0.1-crm.md)).
- SH4 mh3.3f Write the STOP packet with each public item word for word, and its recap.

## Output
- `<run>/sh4/proof-YYYY-MM-DD.md`: the case study draft, the referral drafts, who sends each,
  and the asks table below
- the CRM records at Prospect; `<run>/stop-sh4-mh3.3-YYYY-MM-DD.md` and its recap

| Ask | Who | Intro by | Asked | Followed up | Result |
|---|---|---|---|---|---|

## Exit
- no ask repeats one in `sh2/asks.md`
- every number in the case study ties to a monthly file
- the buyer's ask offers no fee or bonus
- the client's word for word yes is dated before anything public is used
- every referred buyer who replied has one CRM record at Prospect with its source
