# SH2 d2 Proposal

Serves: `objective.md`, both lines. Scopes the closed asset list against the short term
objective and sets a month by month plan that reaches toward the long term one.
Runs in: SH2 alone: the deal's second step. With SH1 in the mix this step doesn't run: SH1 mh1.3 writes the one
proposal at <run>/proposal.md (writer scout); marketer adds the SH2 asset lines as § Campaign
and writes no sh2/proposal.md. Entry: `pitch.md` (d1).
Agent: writer `marketer` · checkers `critic` (words), `ledger` (price math), `compliance` (the words, rule 47)
Skills: `small-business:proposal-builder` · `recap` · `crm-setup` (the phase move)
STOP: The firm owner confirms the size tier and the term (SH1 mh1.3b2) and the payment method and schedule, in chat.

## Input
- `docs/clients/<slug>/sh2/campaign.md` (the asset list), `timeline.md`, `funnel-sheet.md`, `offer.md`
- `objective.md`; the stack map in `intake.md` (the client's accounts and who pays them)
- the price: [../sh1/mh1.3-proposal.md](../sh1/mh1.3-proposal.md) mh1.3b, the one copy

## Do
- d2a Write the scope from the asset list and a plan by month for the engagement's length.
- d2b Write the price from SH1 mh1.3b: the flat monthly rate for the client's company size, with the size it rests on and its source. Never by scope, complexity or how many super harnesses run; no figure is restated here.
- d2c Write the running costs as their own lines, never part of the price: video, image generation, API calls, data, hardware, merch. Each on the client's own account, with its quantity, unit cost or `[FIRM: unit cost]`, and who pays.
- d2d Match the engagement length to the timeline's span, or name the cut or the phase 2.
- d2e Write `[FIRM: price]` and `[FIRM: terms]` wherever the firm owner hasn't set them; no deposit gate ([UH0.1](../uh/uh0.1-crm.md)).
- d2f Bring the open questions this STOP needs from `run.md` § Open questions to it, each with a default or why it has none, plus every `set aside` row that could change scope, price or a promised date ([rule 14](../rules.md)).
- d2g Send the proposal for the STOP with the 60 second recap ([../uh/stop-recap.md](../uh/stop-recap.md)).
- d2h When the firm owner sends it to the buyer, move the CRM record to Proposal sent ([../uh/uh0.1-crm.md](../uh/uh0.1-crm.md)).

## Output
- the STOP packet, `stop-d2.md` ([stop recap](../uh/stop-recap.md))
- `docs/clients/<slug>/sh2/proposal.md`; `stop-d2-recap.m4a`

## Exit
- Every asset line has a proposal line, and every proposal line traces to an asset.
- The price is the SH1 mh1.3b size tier and names its size basis; no other price model appears.
- No `pricing.md` figure (the client's own price) appears in the proposal.
- No running cost is folded into the price; each sits on the client's account with who pays.
- Line items times quantities equal the running cost total; months match the schedule (`ledger`).
- Every price, term and payment method was set by the firm owner in chat, quoted with its date.
- The plan by month is a table.
- The CRM phase reads Proposal sent only after the firm owner sent it.
