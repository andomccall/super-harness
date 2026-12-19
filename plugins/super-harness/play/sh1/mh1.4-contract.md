# SH1 mh1.4 Contract

Serves: both lines in `objective.md`. Locks the scope, price and terms the short and long term lines rest on,
and gives the client one place (the Build Hub) to watch them move.
Runs in: every mode with SH1; in a combo it is the one contract for the whole mix, from
[../templates/contract.md](../templates/contract.md).
Entry: the mh1.3 STOP closed, price and terms set, and the mh2.4 STOP closed (design frozen).
Agent: writer `scout` for the contract · `design` for the Build Hub and decks · checker
`critic`, and `ledger` (contract price matches the proposal) · visual check on the `design` part
([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`
Skills: `build-hub` · `deck` · `recap` · `crm-setup` (the phase moves)
STOP: the client signs. No code before the signature.

## Input
- `proposal.md` (as set at the STOP), `scope.md`, `plan.md`, `people-access.md` (fine print),
  `directions.md` § The look, `intake.md` (their words for the decks)

## Do: the contract (mh1.4a)
- mh1.4a1 Write the scope, the cut list, the price and the terms in one document, from the contract template.
- mh1.4a1b In a combo with SH2, copy `proposal.md` § Campaign into the contract's § 2b The campaign, with no price beside it.
- mh1.4a1c For a next build inside a live term (mh1.3b7), write an amendment from the contract template's § 8b, never a second contract.
- mh1.4a2 Attach `plan.md` and the fine print drafts for the client to approve with it.
- mh1.4a3 Copy the price from `proposal.md` exactly; no new number appears here.
- mh1.4a4 When the builder sends it, move the CRM to Contract sent ([UH0.1](../uh/uh0.1-crm.md)).
- mh1.4a5 When the client signs, move the CRM to Contract signed, with the date.
- mh1.4a6 Track Payment received in the CRM; no deposit gate ([UH0.1](../uh/uh0.1-crm.md)).
- mh1.4a7 After the signature, move the run folder where the [glossary](../glossary.md)'s Run folder line puts it, and note the move in `run.md`.

## Do: the Build Hub (mh1.4b)
- mh1.4b1 Make the Build Hub per [build-hub.md](build-hub.md), in the picked look (`directions.md` § The look), with `plan.md` at the top of Overview.
- mh1.4b2 Share it with the client's owner once they've signed. Sharing is the builder's send.

## Do: the decks (mh1.4c)
- mh1.4c1 Make the product deck in the client's picked look, 8 slides at most: the problem, the solution, the other options and why they fail, the proof, the market size, the team, how to sign up. When SH2 runs in this mix, take its words and proof from the SH2 mh2.1 pitch, re-read for this deck's own reader, with what was only for the buyer cut ([rule 46](../rules.md)); the pitch deck stays the firm's and isn't reused.
- mh1.4c2 Make the investor deck only for a go to market build: the problem, the solution, why now, the market size, traction, the business model, the team, the goals and the ask.
- mh1.4c2b Show the frozen design in the product deck: screenshots of the prototype screens (`design.md`), one per slide where it carries the point.
- mh1.4c3 Build each deck in the picked look and the client's voice (their words from intake), one idea per slide, speaker notes on every slide, [design rules](../design-rules.md).
- mh1.4c4 Mark a missing number [unknown]; never invent one.
- mh1.4c5 Link each deck from the Build Hub Overview.

## Do: the STOP recap (mh1.4d)
- mh1.4d1 Write the STOP packet and recap ([stop recap](../uh/stop-recap.md)) and link it in the Build Hub.

## Output
- the STOP packet, `stop-mh1.4.md` ([stop recap](../uh/stop-recap.md))
- `contract.md` in the run folder (§ 2b The campaign in a combo with SH2), or for a next build inside a live term `amendment-YYYY-MM-DD.md` (§ 8b), the Build Hub link in `run.md`, `deck-product` (and
  `deck-investor` for go to market) linked from the Hub, the recap

## Exit
- the contract price matches `proposal.md` (`ledger`): one size tier, stated once; a next build inside a live term is an amendment (§ 8b), never a second contract
- in a combo with SH2, § 2b matches `proposal.md` § Campaign
- the CRM shows Contract sent, then Contract signed, each with a date
- the Build Hub exists, has `plan.md` on Overview, and links every deck and recap
- the product deck has at most 8 slides and speaker notes on each; the investor deck exists only for go to market
- no number in a deck lacks a source or an [unknown] mark
- no branch exists for this build before the signature date
