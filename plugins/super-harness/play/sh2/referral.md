# SH2 device: Referral

Serves: `objective.md`, both lines. Turns a happy client into the next one: the audience's referrals feed
the client's short term number, the buyer's referrals feed the firm's long term pipeline.
Runs in: any mode with SH2, solo or combo. Opened at SH2 mh2.4i (old labels: [README.md](README.md) § Old labels).
Entry: a win on the record (tr1 opened).
Agent: writer `marketer` · checkers `critic`, `compliance` (every ask and intro, any referral offer)
Skills: `crm-setup` (each referred buyer)
STOP: none (every intro is drafted, never sent; the buyer or the firm owner sends)

## Input
- `docs/clients/<slug>/sh2/asks.md`, `buyer.md`, `followups.md`
- the CRM record (the buyer's contacts); `[CLIENT: referral terms]` from the client

## Do
- rf1 Draft the audience's referral ask inside the campaign, on the client's terms `[CLIENT: referral terms]`. A reward is disclosed where it's offered, and `compliance` passes it.
- rf2 Draft the buyer's referral ask: other buyers like this one, named organizations only, each with the one line intro the buyer would actually say. No fee and no bonus: a referral to the firm is goodwill, asked only after a win.
- rf3 Add a firm CRM record at Prospect for each referred buyer the day the intro lands, source the referrer ([../uh/uh0.1-crm.md](../uh/uh0.1-crm.md)).
- rf4 Log every ask in the [ask ledger](ask-ledger.md).

## Output
- `docs/clients/<slug>/sh2/referrals.md` (the drafts and who sends each)
- rows in `docs/clients/<slug>/sh2/asks.md`

## Exit
- mh2 doesn't close with zero asks in the ledger.
- No referral list is built from personal data the client didn't hand over, and none is scraped.
- The buyer's ask offers no fee or bonus.
- Every referred buyer who replied has a CRM record at Prospect with its source.
- Nothing was sent by the agent.
