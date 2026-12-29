# SH1 The Build Hub

Serves: both lines in `objective.md`. One shared page where the client sees every build's step
against the plan, so progress on the short and long term lines is read, not asked about ([rule 11](../rules.md)).
Runs in: every run, every mode. The starter Hub (hub0) is made at [UH0.1](../uh/uh0.1-crm.md) as soon as `run.md` exists; with SH1 it grows into the four tabs at mh1.4b. Updated every time a step moves. Entry: hub0, `run.md`; hub1 onward, the mh1.3 and mh2.4 STOPs closed.
Agent: writer `design` · checker `critic` · visual check ([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`
Skills: `build-hub`
STOP: none (sharing it with the client's owner is the builder's send)

## Input
- `plan.md`, `run.md`, `directions.md`, the decks and recaps, the canvases, `people-access.md`, the platform list

## The four pillars (tabs)
- **P1 Data KPIs:** PRs merged, PRs a day, lines shipped, agent and connector use. Fed by mh3, mh4.
- **P2 Projects:** every build, its step, who it waits on, the three docs per app. Fed by every step.
- **P3 Designs:** canvases, prototypes, live vs design, brand system, drift. Fed by mh2, mh3.4.
- **P4 Platforms:** every service, key names only, spend caps, state. Fed by mh1, mh4.2.

## Do
- hub0 The starter Hub, from the first step: one page, black on white, so a person always knows where they are. In order: the agreed aim (`objective.md`'s two lines, or "not agreed yet" until UH0.2), where the run is now (the current step in the plain journey of hub10), what comes next and who it waits on, and a link to each STOP packet as it lands. Once UH0.2 agrees the aim, the main session adds a first rough look in the same pass: one screen of the main thing the aim is about, black on white like the rest of hub0, headed "Rough sketch: the real look is picked at UH0.7". Something to look at in the first half hour, not after discovery. It's never a board and never shown as a pick. Under the title, "Updated <date>, at <step>". It's republished in the same pass that moves a step (hub11), and every STOP packet checks it ([stop-recap.md](../uh/stop-recap.md) recap0a). With SH1, mh1.4b builds hub1 to hub10 on top of it at the same link. The main session running UH0.1 (or UH0.8, for a resumed run, once `scout` hands back) writes hub0 and publishes it straight from the artifact tool, with no file on disk and no visual check: it's plain, black on white, nothing designed. Later moves update that page in place.
- hub1 Build the top bar: the client's logo, "Build Hub", tabs Overview, Projects, Designs, Platforms.
- hub2 Put `plan.md` first on Overview, then links to the decks and every STOP recap, in order.
- hub3 Under it, four boxes mh1 to mh4, each with its build count and names; a tap opens its steps, the builds at each, and the STOPs.
- hub4 Then the big numbers: PRs merged, PRs a day, lines shipped, migrations, and call counts for agents, skills and connectors.
- hub5 Projects: one single line row per build: build, step, where it runs, who it waits on; a tap opens notes.
- hub6 Under Projects, the three docs per app (canvas, prototype, live vs design), "Owed" where one is missing.
- hub7 Designs: every design as a thumbnail in a phone or desktop frame, or a list; filter, search, tap to preview; then how to edit, the brand system and the drift table.
- hub8 Platforms: one single line row per service: used for, login and key count masked, state; a tap shows key names. Never a value.
- hub8a Once mh4.2 has closed, show one line on Platforms, word for word, with the sweep's date after it: "Most of our security checks are mapped to the CIS Controls® v8.1, a public standard you can look up at cisecurity.org/controls. They don't cover the whole standard." Never "certified" or "compliant".
- hub9 Use the picked look (`directions.md` § The look); no brand: black on white ([design rules](../design-rules.md)).
- hub10 Write client facing labels in the plain journey (Scoping, Building, Review, Live); the internal 0 to 4 stages stay off the Hub.
- hub11 Update the Hub in the same pass that moves a step in `run.md` ([rule 10](../rules.md)).

## Output
- the Build Hub (a published page), its link in `run.md`

## Exit
hub0, from UH0.1 or UH0.8 on:
- the Hub exists, black on white, and its "at <step>" line matches `run.md`
- once UH0.2 agrees the aim, the rough look is on it, headed as hub0 says

hub1 on, from SH1 mh1.4:
- the visual check ([rule 40](../rules.md)) passed and its verdict is in the Step log
- all four tabs exist and Overview opens on `plan.md`
- every build in `run.md` has a Projects row whose step matches `run.md`
- every app shows three docs or "Owed"
- no key value appears anywhere; Platforms shows names only
- every repeated row is one line at 1280 and 375 wide
- contrast and type pass [design rules](../design-rules.md), measured
- the Step log row lands before the republish, never after
- a public Hub links only to published artifacts, never to repo paths or private ones
- the security line shows only after mh4.2 closed, worded as hub8a has it
- the Keys column shows "N planned" when the names are planned, not yet made
- a row that spans two harnesses shows both steps
- the run counts are numbers only, with no note on who wrote what
