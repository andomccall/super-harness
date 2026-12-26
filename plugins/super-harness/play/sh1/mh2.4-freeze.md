# SH1 mh2.4 Freeze

Serves: both lines in `objective.md`. Fixes the target and the speed numbers mh3 is checked against, so the
90 day line isn't lost to drift and every merge is held to the same bar.
Runs in: every mode with SH1. Entry: mh2.3 done, every change folded in.
Agent: writer `design` (mh2.4d: `scout`) · checker `critic` · visual check ([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`; on mh2.4d also `ledger` and `compliance`
Skills: `recap` · `speed-test` (to set the budget's baseline)
STOP: the client signs off the frozen design (or the operator's `4go`, when the firm owner set it so: [gates](../gates.md))

## Input
- the canvas and prototype (`design.md`), `walkthrough.md`, [design rules](../design-rules.md)
  (Speed budget)

## Do: the concepts canvas (mh2.4a)
- mh2.4a1 Make a separate concepts canvas and link it from `design.md`.
- mh2.4a2 Put every new idea from here on there, never on the frozen target.

## Do: the speed budget (mh2.4b)
- mh2.4b1 Freeze the speed budget from [design rules](../design-rules.md) into `design.md`: LCP, INP, CLS on a mid range phone over 4G, and the slowest API call.
- mh2.4b2 Write any number the builder sets differently, with their reason.
- mh2.4b3 For a stage 2 to 5 build, record today's numbers on the live pages as the baseline with `speed-test`.
- mh2.4b4 List the main pages the budget covers.

## Do: the sign off (mh2.4c)
- mh2.4c1 Write the freeze date and the canvas version into `design.md`.
- mh2.4c2 Put `plan.md` and the fine print drafts (mh1.1e) in the packet, and say that this yes starts the code. Send the STOP recap ([stop recap](../uh/stop-recap.md)). The packet shows everything about to ship: a screen, or for an item with no screen, a plain line on what changes and how it's tested.
- mh2.4c3 Record the client's sign off: who, the date, in their words. When the firm owner made the operator's `4go` the yes ([gates](../gates.md)), record that instead, with the brief or line that says so, never as the client's words.
- mh2.4c4 On the yes, move the run folder where the [glossary](../glossary.md)'s Run folder line puts it, and note it in `run.md`. Already there: say so and move nothing.

## Do: the client's price (mh2.4d, SH1 go to market alone)
- mh2.4d1 Run P4 and P5 of [price and terms](../price/README.md) for what isn't in force yet; write `pricing.md` § Terms and Card and `customer-terms.md`.
- mh2.4d2 Show the card and the terms in the packet beside the frozen design (before mh2.4c2 sends it). The design yes doesn't wait on a pick.
- mh2.4d3 When the client picks, record it word for word with the date in `pricing.md` and clear the draft marks it covers (P5e). No pick yet: the pricing page ships without figures.

## Output
- the STOP packet and recap, `stop-mh2.4.md` ([stop recap](../uh/stop-recap.md))
- `design.md` § Freeze: freeze date, canvas and prototype links at the frozen version, the
  speed budget, the main pages, the concepts canvas link, the sign off
- SH1 go to market alone: `docs/clients/<slug>/pricing.md` § Terms and Card, `docs/clients/<slug>/customer-terms.md`

## Exit
- the visual check ([rule 40](../rules.md)) passed and its verdict is in the Step log
- SH1 go to market alone: P4 and P5 Exits met, and each figure is picked, in force or marked draft
- the freeze date, the canvas version and the sign off (the client's, or the mh2.4c3 `4go`) are recorded
- the speed budget lists LCP, INP, CLS and the API number, and the pages they cover
- a changed number names who set it and why
- the concepts canvas exists and the frozen canvas version has no edit after the freeze date (the
  next build and the as-built pass make new versions; a frozen version is never edited)
- the STOP recap exists
- `run.md` says where the run folder sits after the yes, and it's where the glossary puts it
