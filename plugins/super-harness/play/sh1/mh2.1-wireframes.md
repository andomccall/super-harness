# SH1 mh2.1 Wireframes (doc 1 of 3)

Serves: the short term line in `objective.md`. Draws every screen the 90 day line needs in the picked look (UH0.7), so the
build is checked against a target and no verb reaches mh3 without a control.
Runs in: every mode with SH1, every Full ring build, every Pilot push on a live app (a00 to
a0d, then b1 to b3), and every small, look-only change on one screen, in a run or a standalone `/4go` (a0s alone). Entry: Full ring or new build: mh1.3 STOP closed (or an override line), `directions.md`
holds a recorded pick. Pilot push: the item approved. Small design pass: the change sized as small (the `4go` skill, step 1, or the lane call in [lanes.md](../lanes.md)).
Agent: writer `design` · checker `critic` (a0s: only when it adds a control) · visual check ([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`
Skills: `directions` (the picked board as the starting style)
STOP: none. Pilot push: none unless `run.md` records a client ask to see it.

A canvas version is its own published page with its own link, named `<app> canvas vN`; `design.md`
§ Versions lists each one with its date and what it is (frozen, as-built, in change). A published
version is never republished. `design.md` lives in the app's run folder.

## Input
- `design.md` § As built and § Versions (a live app), `directions.md` (the pick), `verbs.md`, `interview.md` (surfaces, flows, views),
  `people-access.md` (roles, matrix), `plan.md`, [design rules](../design-rules.md)

## Do
- mh2.1a00 Live app only (a00 to a0d). No as-built version for a live app yet: draw every live screen at 1280 and 375 from the live app into a canvas version marked as-built (start from the app's original canvas when one exists), save each live screenshot in the run folder, and have `critic` check the pairs. Then a0a.
- mh2.1a0a Copy the as-built version from `design.md` § As built to a new version.
- mh2.1a0b Draw only the change on the new version.
- mh2.1a0c Mark each changed or new screen on the canvas and list it in `design.md` § Changes in this version: screen, what changed, item id.
- mh2.1a0d Apply a2 to a7 to the marked screens only, then go to b1.
- mh2.1a0s The small design pass, for one small, look-only change on one screen ([rule 39](../rules.md)), in a run or a standalone `/4go`: spawn `design` with `model: "sonnet"` and a brief of the screen, the change and the canvas version. It runs a0a to a0c on that one screen (an app with no canvas yet: it first draws that one screen from the live app as the as-built version). One round of notes: the visual check's on that screen alone, applied once by `design`. On someone else's app the lead also shows the owner the new version's link, and code waits for their yes to it (the `4go` skill, step 2); on your own app the request that asked for the change is the yes. `critic` runs only when the change adds a control, and then b1 to b3 apply too. Then code. The as-built pass (mh3.4c) follows once it's live.
- mh2.1a1 New build: start here. Full ring or new build only: check `directions.md` has a pick, a name and a date. None: stop and go back to [UH0.7](../uh/uh0.7-design.md).
- mh2.1a2 Start the canvas from the picked board: its layout, type and density. Never a fresh look.
- mh2.1a3 Draw every screen of every surface in scope, desktop and phone.
- mh2.1a4 Draw the nav as the left icon rail, collapsible, and the bottom bar on phone. The one exception: the owner picked the board's own nav at UH0.7, and `directions.md` records that pick in their words with its date. Then a2's board sets the nav too, and `design.md` notes why there's no rail.
- mh2.1a5 Draw every list as single line rows, secondary data inline.
- mh2.1a6 Draw the empty, loading and broken state for every thing in `verbs.md`.
- mh2.1a7 Draw what each role sees differently, from the role by route matrix.
- mh2.1a8 Private data that must stay on the owner's computer (the company mod's data handling item): the canvas is a local HTML file in the run folder, opened from disk, never published. `design.md` § Canvas and § Versions give its path where a link would go, and the Build Hub names the file without opening it. Every other line of this step holds.
- mh2.1b1 Give every in scope verb in `verbs.md` a control on a named screen.
- mh2.1b2 Write the verb to screen table: verb, screen, control. A verb with no control is a gap to fix here.
- mh2.1b3 Write the canvas link into `design.md` and `run.md`, and on the Build Hub Designs tab.
- mh2.1b4 A stage 1 prototype or a stage 2 to 5 live app with no as-built canvas is redrawn here as the target; what exists is evidence, never the canvas, except the as-built version (a00, mh3.4c).

## Output
- the canvas (a published page, or the local file mh2.1a8 names), linked from `design.md` § Canvas and § Versions; the verb to
  screen table in `design.md`; on a live app, `design.md` § Changes in this version

## Exit
- the visual check ([rule 40](../rules.md)) passed and its verdict is in the Step log
- a0s alone: the one screen's visual check passed, its verdict in the Step log in a run or in the PR description in a standalone `/4go`, and the change is on a new canvas version; on someone else's app, the owner's dated yes to the new version's link is in the Step log or the PR description; the lines below apply only to the screen it touched
- the canvas uses the picked direction's layout, type and density
- every surface in scope has its screens at desktop and phone
- every in scope verb has a row in the verb to screen table with a control
- every thing shows empty, loading and broken
- every list row on the canvas is one line
- the nav is the left icon rail and bottom bar, or `directions.md` records the owner's pick of the board's own nav (a4)
- a canvas holding private data that must stay local is a file in the run folder, not a published page (a8)
- on a live app: the canvas is a new version of the as-built one, and every changed screen is marked and listed
