# SH1 mh3.4c As built

Serves: the long term line in `objective.md`. Brings the design to what's live, so the next build
starts from the truth and never redraws a screen that already shipped.
Runs in: every mode with SH1, both lanes, after mh3.4 on every item that went live. Entry: mh3.4
done, `live-vs-design.md` written. Also after a small design pass (mh2.1a0s, [rule 39](../rules.md)): Entry is the change seen live; c1 is skipped (no drift rows were written), c5 starts `live-vs-design.md` § As built with the one pair, and outside a run c6 writes only `design.md`.
Agent: writer `design` · checker `critic` · visual check ([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`
Skills: `directions` (the version's look, unchanged)
STOP: none

## Input
- `live-vs-design.md` (drift rows), `design.md` § Versions and § Changes in this version, the live
  app at 1280 and 375

## Do
- mh3.4c1 Give each drift row in `live-vs-design.md` a call: the live app is wrong (code fix, back to mh3.1) or the canvas is (redraw). Write the call on the row.
- mh3.4c2 Copy the version this item built to (frozen, the mh2.1a0 one, or the mh2.1a0s one) to a new version marked as-built.
- mh3.4c3 Redraw every screen that changed from the live app at 1280 and 375.
- mh3.4c4 Save each live screenshot as a file in the run folder, `assets/as-built/<screen>-<width>.png`.
- mh3.4c5 Write `live-vs-design.md` § As built: one row per pair, the screenshot path, the canvas screen, and match or explained drift.
- mh3.4c6 Publish the version (or keep it local by [mh2.1a8](mh2.1-wireframes.md)) and write its link and date into `design.md` § As built and § Versions, `run.md` and the Build Hub Designs tab.
- mh3.4c7 Once `critic` passes this step, mark the item live in the work queue (`work` skill, step 5).

## Output
- the as-built canvas version (a published page, or local by mh2.1a8), `live-vs-design.md` § As built, the screenshots
  in `assets/as-built/`, the links in `design.md`

## Exit
- the visual check ([rule 40](../rules.md)) passed and its verdict is in the Step log
- every drift row has a call written on it
- every changed screen has a pair row with a screenshot path that opens and a match or explained-drift mark
- `design.md` § As built links the new version, dated on or after the live date in `run.md`
- the next build's mh2.1a0a has a version to copy
- the item isn't marked live in the queue until `critic` passes mh3.4c
- after a standalone small pass (no run): the visual check verdict is in the PR description or `design.md` § Versions, the new version is dated on or after the merge, and the queue line doesn't apply
