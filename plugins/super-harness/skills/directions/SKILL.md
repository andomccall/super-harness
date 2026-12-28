---
name: directions
description: "Make the design directions a client picks from before anything is designed or built: three for a new website, landing page or campaign look, one for app screens. Use whenever someone asks for a site, a landing page, a campaign look, \"a few looks\", \"options\" or \"versions\" of a page."
---

# Directions

The step owns the counts, the board content and the exit: `${CLAUDE_PLUGIN_ROOT}/play/uh/uh0.7-design.md`.
Run its Do lines in order. Where this skill and the step differ, the step wins.

## How

1. Read the inputs the step names (`objective.md`, `interview.md` for the brand, `scope.md`
   § Build or buy when SH1 runs, `run.md` for the mode): a bought tool gets no board.
2. Take the count and the board content from the step. Never collapse three into one because
   a brand exists: the brand fixes the palette, the boards still differ.
3. Name each board's layout, type family and density before drawing, so the step's "differ on
   at least two" check is on paper. Some values to pick from:
   - layout: one long story · split hero with proof · dense index · editorial grid · single column form
   - type: grotesk · serif display · monospace · humanist sans · condensed
   - density: airy · balanced · packed
   Campaign boards: `marketer` writes the words first and all three boards carry the same ones
   (rule 46, `${CLAUDE_PLUGIN_ROOT}/play/design-rules.md` § Words first), then `compliance` reads them (rule 47).
4. Build every board on ONE design canvas (Artifact `quickstart`, intent design), real content,
   desktop frame, body 16px, contrast 4.5 to 1 (`${CLAUDE_PLUGIN_ROOT}/play/design-rules.md`).
5. Under each board, one line: who it suits and what it trades.
6. Write `directions.md` in the run folder: the canvas link, each board's three names, a blank
   Picked line. Record the pick by name and date; a blend is a pick, written exactly.
7. The client sees the boards when the step says (by default with the scope packet) and only on
   the operator's send.

## A skip

Only with an override line in the run's `overrides.md` (`${CLAUDE_PLUGIN_ROOT}/play/uh/overrides.md`). "Just make
one" in chat isn't a skip.

## Where it runs
UH0.7 Design. A campaign look is a landing hero, an ad and a social post.
