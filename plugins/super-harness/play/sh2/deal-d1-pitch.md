# SH2 d1 Pitch

Serves: `objective.md`, the short term line. Sells the approved plan to the buyer in one
artifact, the step that turns the plan into a signed engagement working toward the short term
number.
Runs in: any mode with SH2, solo or combo: the deal's first step, after the mh2.2 STOP and before
mh2.3 Launch. The firm selling the engagement to the buyer, never the client's own sales (that's
mh1). The pitch deck is made here; SH1 mh1.4c reuses its words and proof, never the deck.
Entry: the mh2.2 STOP cleared (or a skip line in `overrides.md`).
Agent: writer `design` (the deck), `marketer` (the words and the buyer's objections) · checkers `critic`, `compliance` (the words, before layout) · visual check on the `design` part ([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`
Skills: `marketing:draft-content`, `design:ux-copy` (the words) · `deck` · `crm-setup` (a no or a stall)
STOP: none

## Input
- `docs/clients/<slug>/sh2/buyer.md`, `offer.md`, `funnel-sheet.md`, `stop-mh2.2.md`
- call notes on the CRM record; `objective.md`
- the client's identity from the company mod (the firm's own deck uses the firm's brand; black on white, Geist, only if it has none)

## Do
- d1a0 Words first ([rule 46](../rules.md)): `marketer` writes every slide and note line (d1b) for the buyer in `buyer.md` before `design` opens the deck; `compliance` reads them (rule 47); `design` sets those words and adds none.
- d1a Make one deck in the firm's own look (its brand; black on white by default): the pitch is the firm selling to the buyer; the client's UH0.7 pick was made at the mh1.4 STOP. In a combo, this deck carries the build too; no second pitch document.
- d1b Write what it says: the problem in the buyer's words, why now (sourced), the plan approved at mh2.2 (the scripts, the deck, the campaign, the training), the funnel sheet's headline (the objective and what it takes), the proof, the one ask.
- d1c Use a past client as proof only with that client's yes on record (the date and where it's filed).
- d1d Write the buyer's objections in `pitch.md` § Objections: the five this buyer raises to the firm (from discovery and past calls), each with its answer and its proof. The client's own objection sheet is mh1.4c; never mix the two.
- d1e Put no firm price, range or term in the deck, the words or § Objections before the proposal STOP (SH2 d2, or SH1 mh1.3 in a combo). A price objection is answered with the value, never a figure.
- d1f On a no or a stall, write a reason code (price, timing, fit, went elsewhere, no decision) and a nurture date on the CRM record; the deal stays at Prospect, status Nurturing, or exits as Lost. Never deleted.

## Output
- `docs/clients/<slug>/sh2/pitch.md` (the deck link, the word sheet, its cut lines, the finished deck's full text, § Objections)

## Exit
- the visual check ([rule 40](../rules.md)) passed and its verdict is in the Step log
- `pitch.md` names the avatar, and every line on the slides and in the notes matches the word sheet ([rule 46](../rules.md)); `critic` found no line that wasn't for the buyer.
- `compliance`'s read of the words is dated in `pitch.md`, every must change is made, and every owner's call is in `run.md` § Open questions ([rule 47](../rules.md)).
- One pitch deck, in the firm's look; SH1 mh1.4c reuses its words and proof, never the deck.
- § Objections has five rows, each with an answer and a proof.
- Every named client used as proof has a dated yes on file.
- No price, range or term in any d1 output before the proposal STOP.
- Every no or stall has a reason code and a nurture date on the CRM record.
