# SH1 mh2.3 Walkthrough

Serves: the short term line in `objective.md`. Catches what would slow adoption (a thing said twice, text too faint to
read, a flow the client doesn't recognize) while it's still a canvas edit.
Runs in: every mode with SH1. Entry: mh2.2 done.
Agent: writer `design` · checker `critic` · visual check ([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`
Skills: none
STOP: none (the client clicks through here; the sign-off is mh2.4)

## Input
- the canvas and prototype (`design.md`), `directions.md`, [design rules](../design-rules.md)

## Do: the agent's count (mh2.3a)
- mh2.3a1 Read every screen top to bottom.
- mh2.3a2 Cut every claim, number, list or action that appears twice on a screen; a fixed action bar is the one allowed repeat.
- mh2.3a3 Cut every section that doesn't answer the reader's question at that point.
- mh2.3a4 Measure contrast on the rendered colors with axe DevTools (the `color-contrast` rule) on the prototype in Chrome; record each failing pair and its ratio.
- mh2.3a5 Measure type with the browser's computed style (`getComputedStyle`): body size, and the weight of any text under 24px.
- mh2.3a6 Run a repeated sibling row check (for example a `check-rows.js` script) on every touched page at 1280 and 375; ship only on "ok".
- mh2.3a7 Fix every failure before the client sees it, or show the owner's preferred look beside the passing one with both numbers. The passing one is the default. When the owner keeps their own look after seeing both, log it in `run.md` § Decisions: the pair, both ratios, the owner's words and the date.

## Do: the client clicks through (mh2.3b)
- mh2.3b1 Have the client click through every flow on the prototype, live or on a call. The owner opens one full record and each main list in it before the freeze.
- mh2.3b2 Record what they say in their words, per screen.
- mh2.3b2a The owner does one piece of their real work on the prototype: a task from this week, with that week's records, real only on a local prototype ([mh2.1a8](mh2.1-wireframes.md)) and masked on a published one, start to finish, saying aloud where it slows them. A click-through shows the screens work. Real work shows whether they fit how the owner works, and a screen that feels wrong there is a change here, not after the build.
- mh2.3b3 Refine inside the picked direction. A request for a different direction is a change with its cost in days, never a reopened pick (UH0.7).

## Do: the change log (mh2.3c)
- mh2.3c1 Log every change: screen, what changed, who asked, why, the date.
- mh2.3c2 Fold every change into the canvas and the prototype the same day.
- mh2.3c3 Count the changes for the scoreboard (Walkthrough changes).

## Output
- `walkthrough.md` in the run folder: § Count (cuts made), § Readability (each tool, each
  number), § Real work (the task, the records used, what slowed the owner), § Changes (the log)

## Exit
- the visual check ([rule 40](../rules.md)) passed and its verdict is in the Step log
- no screen repeats a claim, number, list or action outside a fixed bar
- every text pair measures at least 4.5 to 1 (body) or 3 to 1 (large text, controls), with the tool named, or is a pair the owner kept after seeing both, logged in § Decisions by a7
- body text measures at least 16px; nothing under 24px is thin
- the row check says "ok" at 1280 and 375
- the owner did one real task from this week end to end on the prototype, and § Real work records it with the date, where it slowed them, and whether the records were real (local prototype, mh2.1a8) or masked (published)
- every logged change shows as folded in on the canvas
