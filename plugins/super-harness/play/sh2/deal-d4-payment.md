# SH2 d4 Payment and hand-off

Serves: `objective.md`, the short term line. Gets the engagement billed and every promise into
the client's own system, so delivery toward the short term number starts the day after signing.
Runs in: any mode with SH2, solo or combo: the deal's last step, before mh2.3 Launch. In a
combo, one invoice covers the mix and SH1 mh1.4a6 tracks Payment received; this step adds the SH2 hand-off. Entry: the contract signed
(CRM at Contract signed).
Agent: writer `marketer` · checker `critic`; `ledger` for the invoice figures
Skills: `crm-setup` (Payment received)
STOP: none (sending the invoice is your click, a gate)

## Input
- the signed contract and the proposal (`sh2/` alone, the run folder top in a combo)
- the stack map in `intake.md`; `sh2/discovery-addon.md`; call notes on the CRM record

## Do
- d4a Draft the first invoice in the firm's billing tool, from the signed terms. In a combo, draft it once for the mix.
- d4b Hand it to the firm owner to send. They send it and connect any processor, outside the session.
- d4c When it's paid, move the CRM record to Payment received ([../uh/uh0.1-crm.md](../uh/uh0.1-crm.md)). No deposit gate ([UH0.1](../uh/uh0.1-crm.md)).
- d4d Write the sales to ops hand-off: the signed scope, every promise from the pitch and the call notes (the promises approved through the comms loop, [CM.4d](../uh/comms-loop.md)), the client's contacts, the start date.
- d4d1 Name the client's system that holds it, by name from the stack map (their CRM, project tool or the firm's CRM workspace), and move the hand-off into it.
- d4d2 Name the ops owner and set a kickoff inside `[CLIENT: days]`.

## Output
- the invoice draft in the firm's billing tool, linked from `docs/clients/<slug>/sh2/payment.md`
- `docs/clients/<slug>/sh2/hand-off.md`

## Exit
- Invoice figures equal the signed terms (`ledger`); a combo has one invoice, not one per harness.
- The CRM phase reads Payment received only when the firm's billing tool shows it paid.
- No deposit gate ([UH0.1](../uh/uh0.1-crm.md)); any mh2.3 or mh3 wait on payment quotes the signed contract's clause.
- Every promise in the pitch, its § Objections and the call notes appears in the hand-off.
- The hand-off names the client's system from the stack map, an ops owner and a kickoff date.
