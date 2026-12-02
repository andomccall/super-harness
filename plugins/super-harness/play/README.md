# The Super Harness: index

The whole play, as a table of contents. Detail lives in the step files; every step names its
objective, agent, skills, output and exit ([template](step-template.md)). Play v2.

## Start here: UH0, UH1, UH2, before any super harness

[Setup Code](uh/setup-code.md) first for anyone not on Claude Code. Then, once per client:

| Step | What it settles | File |
|---|---|---|
| UH0.0 | The profile: company, team, reviews, brand, social reach against competitors, before the first meeting | [uh/uh0.0-profile.md](uh/uh0.0-profile.md) |
| UH0.1 | The client in the firm's CRM, on the phase bar, and their mod | [uh/uh0.1-crm.md](uh/uh0.1-crm.md) |
| UH0.2 | The objective: short term and up to 12 months | [uh/uh0.2-objective.md](uh/uh0.2-objective.md) |
| UH0.3 | The run mode: which super harnesses, in what order | [uh/uh0.3-run-mode.md](uh/uh0.3-run-mode.md) |
| UH1 | Discovery: the core (UH1.1 to UH1.3), then each harness's add-on | [uh/uh1-discovery.md](uh/uh1-discovery.md) |
| UH2 | Design: the boards, and the client picks the look | [uh/uh2-design.md](uh/uh2-design.md) |

The ultra harness (UH) is UH0 to UH2 plus any combination of the super harnesses, a run mode
name, never a price: [uh/README.md](uh/README.md).

## The super harnesses

Each is a ring of four mini harnesses, mh1 to mh4. Each runs alone or in any combination.

| Harness | For | Index |
|---|---|---|
| SH1 Build | software: prelim (after UH1 and UH2), design, dev, post | [sh1/README.md](sh1/README.md) |
| SH2 Sales and marketing | win the client, deliver, turn the result into the next client | [sh2/README.md](sh2/README.md) |
| SH3 Team and scale | the organization: GCCO, money, compliance, people | [sh3/README.md](sh3/README.md) |

SH4 is out of the index until it's defined.

## Shared, written once

| File | Holds |
|---|---|
| [rules.md](rules.md) | the agent rules, numbered |
| [gates.md](gates.md) | every STOP and gate, and whose yes |
| [lanes.md](lanes.md) | Pilot push and Full ring |
| [templates/contract.md](templates/contract.md) | the one contract for any mix |
| [step-template.md](step-template.md) | the shape of every step file |
| [design-rules.md](design-rules.md) | the look, readability, single line rows |
| [glossary.md](glossary.md) | labels, shorthand, terms |
| [uh/overrides.md](uh/overrides.md) | how a STOP gets skipped on purpose |
| [uh/stop-recap.md](uh/stop-recap.md) | the 60 second audio recap at every STOP |
| [uh/setup-code.md](uh/setup-code.md) | setting up a person on Claude Code |
| [uh/play-mh4.md](uh/play-mh4.md) | the play's own post, and the new model pass |

## Companies

Each company runs this play plus its own mod, a short overlay file in its run folder. The run
log lives in the CRM (default: `crm.md` in the run folder).

## Reading order for an agent

1. This file. 2. The run's `run.md` and `objective.md`. 3. The company's mod. 4. The step file
for the step you're on, and the shared files it links. Nothing else.
