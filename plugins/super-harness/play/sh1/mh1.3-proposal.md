# SH1 mh1.3 Proposal

Serves: both lines in `objective.md`: the client buys the short term line at a flat rate they
can hold for the long term one.
Runs in: every mode with SH1. In a combo it is the one proposal for the whole mix
(`<run>/proposal.md`); SH2 adds its asset lines as § Campaign. [Full ring as support](../lanes.md) replaces it with one line on its `requests.md` row. Entry: mh1.2 done, `plan.md` on one page.
Agent: writer `scout` · checkers `ledger` (price math), `critic` (scope matches the plan), `compliance` (the words, rule 47)
Skills: `recap` · `crm-setup` (the phase move)
STOP: the builder confirms the size tier and the term, and sets the payment terms

## Input
- `scope.md`, `plan.md`, `verbs.md`, `migration.md` (when any), `intake.md` (headcount),
  `run.md` (mode, § Open questions, the UH0.7 show date), `directions.md` (the boards)

## Do
- mh1.3a1 List the cost drivers: software only or hardware too, hosting, database, video, image generation, API calls, data and storage.
- mh1.3a2 Price monthly running costs per service, each with its named cap or "cap unverified" and the billing URL.
- mh1.3a3 Record each running cost's evidence in `proposal.md`: the pricing page URL, the figure as read, the date read.
- mh1.3b1 The price is a flat monthly rate by company size, never by scope, complexity or how many super harnesses are in the mode (the averages even out across clients).
- mh1.3b2 Size, by the headcount in intake.md § People (UH0.5i) with its source: small under 10 [FIRM], [FIRM: small monthly rate]; midsize 10 to 100 [FIRM], [FIRM: midsize monthly rate]; enterprise over 100 [FIRM], [FIRM: enterprise monthly rate]. The term is the tier's: small 3 months; midsize and enterprise [FIRM: 3 to 6], written as one number at the STOP, never set by scope. The term starts [FIRM: the day the contract is signed]. Past the term it renews at the same monthly rate, month to month, under the contract's § 8.
- mh1.3b3 Running costs (the cost drivers: hosting, database, APIs, data) are listed separately, on the client's own accounts with caps; they're never part of the price.
- mh1.3b4 Write the price once. A combo shows the one size tier, never a second price in § Campaign or anywhere else.
- mh1.3b6 Support and next builds inside a live term ([lanes](../lanes.md) and [requests](../uh/feedback-loop.md) read them here): a fix to what was delivered [FIRM: costs nothing past the monthly rate, in either lane, while the contract runs]; a next build for a client already paying a tier [FIRM: runs inside that tier at no second price, one build at a time, the next queued behind rule 28], on a written amendment (contract template § 8b) whose term starts at its signature; a tier changes only when the headcount crosses a band, by a written amendment the client signs.
- mh1.3b7 A next build inside a live term writes its price block as "inside the current tier (mh1.3b6)" with no figure, and its STOP sets only the amendment's term.
- mh1.3b8 A starter CRM from mh1.1m is listed as its own build inside the one size tier, with its running costs on the client's accounts, never a second price.
- mh1.3c1 In a combo, take SH2's asset lines into § Campaign with no price beside them.
- mh1.3d1 Write the payment terms as [FIRM]; the builder fills them at the STOP.
- mh1.3d2 Bring every `open`, `late` and `LO` question this STOP needs from `run.md` § Open questions to it in one batch, in the [rule 48](../rules.md) shape, plus every `set aside` row that could change scope, price or a promised date (rule 14).
- mh1.3d3 Write the proposal in the firm's voice, black on white, with the boards and mocks as snippets ([two tracks](../design-rules.md)). Bring the UH0.7 boards to this STOP unless SH2 is in the mode (picked at SH2 mh1.4) or `run.md` has an earlier show date ([UH0.7j](../uh/uh0.7-design.md)).
- mh1.3d4 Write the STOP packet and recap ([stop recap](../uh/stop-recap.md)).
- mh1.3e1 When the builder sends the proposal, move the CRM to Proposal sent ([UH0.1](../uh/uh0.1-crm.md)). Sending it is the builder's.

## Output
- `proposal.md` in the run folder: the package, the cut list, § Campaign (combo with SH2), the
  size tier and its headcount source, the running costs with caps (separate from the price), the
  payment terms, the open questions with defaults; `stop-mh1.3.md` and its recap

## Exit
- the price is one size tier, stated once, with the headcount it rests on and its source; a next build inside a live term reads "inside the current tier (mh1.3b6)" with no figure
- no `pricing.md` figure (the client's own price) appears in the proposal or its packet
- no price is tied to scope, complexity or the number of harnesses; no per harness or ultra harness price appears
- `ledger` ties the tier to the headcount and checks every running cost against its mh1.3a3 record (URL, figure, date), and the total foots
- every running cost has a cap or "cap unverified" with its billing URL, and sits outside the price
- after the STOP, every [FIRM] mark is confirmed or changed; the term is one number of months
- when any proposed date falls past the term, the proposal says so to the client in one line, and the packet shows the total to reach every date at the same rate
- a starter CRM from mh1.1m appears as its own build, with no price of its own
- the STOP recap exists; the CRM shows Proposal sent with its date once it's sent
