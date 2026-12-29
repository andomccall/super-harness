# SH1 mh2.2 Prototype (doc 2 of 3)

Serves: the short term line in `objective.md`. Lets the client walk the flows the 90 day line depends on before a line
of production code, so changes cost minutes now instead of days in mh3.
Runs in: every mode with SH1. Entry: mh2.1 done.
Agent: writer `design` · checker `critic` · visual check ([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`
Skills: none
STOP: none

## Input
- the canvas (`design.md` § Canvas), `interview.md` (flows), `intake.md` (real data and counts)

## Do
- mh2.2a1 Link every screen the way it'll work: every nav item, button and row tap goes where it will.
- mh2.2a2 Walk every flow in `interview.md` start to end on the prototype; a dead end is fixed here.
- mh2.2a3 Build it at phone and desktop width.
- mh2.2b1 Fill it with real sample data from the client's own records found at intake, never lorem ipsum.
- mh2.2b2 Strip or swap any personal detail in that sample (names, phones, emails) in every published prototype and anything shown outside the firm. A prototype kept on the owner's computer for the owner's own use ([mh2.1a8](mh2.1-wireframes.md)) may show the real records.
- mh2.2b3 Size lists to the real counts, so a 3,000 row list looks like 3,000 rows, not 5.
- mh2.2b4 Write the prototype link into `design.md` and the Build Hub Designs tab.
- mh2.2b5 Book the owner's walkthrough on the calendar when the prototype starts, not when it's ready.

## Output
- the prototype (a published page, or a local file by [mh2.1a8](mh2.1-wireframes.md)), linked from `design.md` § Prototype

## Exit
- the visual check ([rule 40](../rules.md)) passed and its verdict is in the Step log
- every flow in `interview.md` runs start to end with no dead link
- no lorem ipsum, no placeholder names
- every list shows a count matching `intake.md` or `interview.md`
- no real personal detail appears unmasked in a published prototype or anything shown outside the firm; a local one by mh2.1a8 says so in `design.md`
