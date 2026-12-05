# SH1 mh2.4 Freeze

Serves: both lines in `objective.md`. Fixes the target and the speed numbers mh3 is checked against, so the
90 day line isn't lost to drift and every merge is held to the same bar.
Runs in: every mode with SH1. Entry: mh2.3 done, every change folded in.
Agent: writer `design` · checker `critic`
Skills: `recap` · `speed-test` (to set the budget's baseline)
STOP: the client signs off the frozen design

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
- mh2.4c2 Send the STOP recap ([stop recap](../uh/stop-recap.md)).
- mh2.4c3 Record the client's sign off: who, the date, in their words.

## Output
- `design.md` § Freeze: freeze date, canvas and prototype links at the frozen version, the
  speed budget, the main pages, the concepts canvas link, the sign off

## Exit
- the freeze date, the canvas version and the client's sign off are recorded
- the speed budget lists LCP, INP, CLS and the API number, and the pages they cover
- a changed number names who set it and why
- the concepts canvas exists and the frozen canvas version has no edit after the freeze date (the
  next build and the as-built pass make new versions; a frozen version is never edited)
- the STOP recap exists
