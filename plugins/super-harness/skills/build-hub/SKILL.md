---
name: build-hub
description: "Make or update a client's Build Hub, the shared page with the one page plan, every build's step, the designs and the platforms. Use every time a build changes step, or for \"build hub\", \"client hub\" or \"update the hub\"."
---

# Build Hub

Step file (owns the layout and order; the step wins): `${CLAUDE_PLUGIN_ROOT}/play/sh1/build-hub.md`.

## Do
1. Read the run's `run.md`, `objective.md`, `plan.md`, and the company mod.
2. At UH0.1, or UH0.8 for a resumed run: the starter Hub (step file hub0), one page, black on white, written by the main session and published straight from the artifact tool, no file on disk. Once UH0.2 agrees the aim, add the aim and the rough look. At SH1 mh1.4: update that page in place (Artifact `quickstart` for the build) (intent other), then build in the client's brand (none:
   black on white). Tabs: Overview, Projects, Designs, Platforms, as the step file lays out.
3. Overview in the step's order (`build-hub.md`); the objective's two lines sit with the plan.
4. Platforms: one row per service, key names only, never a value.
5. Every step change: update the build's row the same day.
6. Record the link in `run.md`. Sharing with the client's owner is the operator's click from the page's
   Share menu; say so when handing over.

## Exit
- hub0: the hub exists, black on white, its "at <step>" line matches `run.md`, and, once the aim is agreed, the aim and the rough look headed as hub0 says are on it
- from SH1 mh1.4: the hub links `objective.md`'s lines and the one page plan
- every build shows its current step with prefix
- no key value anywhere on the page

## Where it runs
UH0.1 or UH0.8 (the starter Hub, hub0), SH1 mh1.4 (grown into the four tabs, shared with the client's owner), and every time a step moves.
