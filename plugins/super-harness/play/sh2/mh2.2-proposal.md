# SH2 mh2.2 Proposal

Serves: `objective.md`, both lines. Scopes the closed asset list against the short term
objective and sets a month by month plan that reaches toward the long term one.
Runs in: SH2 alone. With SH1 in the mix this step doesn't run: SH1 mh1.3 writes the one
proposal at <run>/proposal.md (writer scout); marketer adds the SH2 asset lines as § Campaign
and writes no sh2/proposal.md. Entry: `pitch.md` (mh2.1).
Agent: writer `marketer` · checkers `critic` (words), `ledger` (price math)
Skills: `small-business:proposal-builder` (unverified) · `recap` · `crm-setup` (the phase move)
STOP: you set the price and the payment terms (method, schedule, any deposit) together, in chat.

## Input
- `docs/clients/<slug>/sh2/campaign.md` (the asset list), `timeline.md`, `funnel-sheet.md`, `offer.md`
- `objective.md`; the stack map in `intake.md` (the client's accounts and who pays them)
- the price: [../sh1/mh1.3-proposal.md](../sh1/mh1.3-proposal.md) mh1.3b, the one copy

## Do
- mh2.2a Write the scope from the asset list and a plan by month for the engagement's length.
- mh2.2b Write the price from SH1 mh1.3b: the flat monthly rate for the client's company size, with the size it rests on and its source. Never by scope, complexity or how many super harnesses run; no figure is restated here.
- mh2.2c Write the running costs as their own lines, never part of the price: video, image generation, API calls, data, hardware, merch. Each on the client's own account, with its quantity, unit cost or `[FIRM: unit cost]`, and who pays.
- mh2.2d Match the engagement length to the timeline's span, or name the cut or the phase 2.
- mh2.2e Write `[FIRM: price]` and `[FIRM: terms]` wherever you haven't set them. No deposit line unless you set one.
- mh2.2f Bring every open question from `run.md` § Open questions with its default to the STOP.
- mh2.2g Send the proposal for the STOP with the 60 second recap ([../uh/stop-recap.md](../uh/stop-recap.md)).
- mh2.2h When you send it to the buyer, move the CRM record to Proposal sent ([../uh/uh0.1-crm.md](../uh/uh0.1-crm.md)).

## Output
- `docs/clients/<slug>/sh2/proposal.md`; `stop-mh2.2-recap.m4a`

## Exit
- Every asset line has a proposal line, and every proposal line traces to an asset.
- The price is the SH1 mh1.3b size tier and names its size basis; no other price model appears.
- No running cost is folded into the price; each sits on the client's account with who pays.
- Line items times quantities equal the running cost total; months match the schedule (`ledger`).
- Every price, term, discount and payment method was set by you in chat, quoted with its date.
- The plan by month is a table.
- The CRM phase reads Proposal sent only after you sent it.
