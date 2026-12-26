# The ultra harness (UH): index

Three loops, each made of micro loops. "Ultra harness" names the run, never a price.

| Loop | Micro loops |
|---|---|
| UH0 Front door | UH0.0 to UH0.7, below, once per client (UH0.8 Resume for work that's live, in use or already agreed, with no run file) |
| UH1 Win and build | [SH1 Build](../sh1/README.md), [SH2 Sales and marketing](../sh2/README.md) |
| UH2 Scale | [SH3 Team and scale](../sh3/README.md), [SH4 Assurance](../sh4/README.md); the next build starts back at UH0 |

SH1, SH2 and SH3 run alone or in any combination, in the order UH0.3 declares; SH4 runs once something is live or being delivered.

## UH0 Front door

[Setup Code](setup-code.md) for anyone not on Claude Code yet, then:

| Step | File |
|---|---|
| UH0.0 The profile, from public sources, before the first meeting | [uh0.0-profile.md](uh0.0-profile.md) |
| UH0.1 Who it's for and what they've agreed ([business terms](business-terms.md)), and an outside client in the CRM, on the phase bar | [uh0.1-crm.md](uh0.1-crm.md) |
| UH0.2 The objective, short and long term | [uh0.2-objective.md](uh0.2-objective.md) |
| UH0.3 The run mode | [uh0.3-run-mode.md](uh0.3-run-mode.md) |
| UH0.4 to UH0.6 Discovery: the core, then each harness's add-on | [uh0-discovery.md](uh0-discovery.md) |
| UH0.4 The starting point | [uh0.4-starting-point.md](uh0.4-starting-point.md) |
| UH0.5 Intake | [uh0.5-intake.md](uh0.5-intake.md) |
| UH0.6 The interview | [uh0.6-interview.md](uh0.6-interview.md) |
| UH0.7 Design: the boards and the client's pick | [uh0.7-design.md](uh0.7-design.md) |
| UH0.8 Resume: work that's live, in use or already agreed, with no run file, in place of the steps it marks met or past | [uh0.8-resume.md](uh0.8-resume.md) |

## Used at every step

| File | When |
|---|---|
| [stop-recap.md](stop-recap.md) | every STOP ships a packet and a 60 second audio recap |
| [overrides.md](overrides.md) | a STOP is skipped on purpose |
| [setup-code.md](setup-code.md) | a person isn't on Claude Code yet (runs once, before UH0) |
| [client-mini.md](client-mini.md) | a client's own build machine, after the go and before mh3.1 (the kit is `mini/` at the repo root, outside the plugin) |
| [trueup.md](trueup.md) | after SH1 mh4.2 on every build, monthly once a PR has merged ([SH4](../sh4/README.md)), and any time on `/trueup` |
| [feedback-loop.md](feedback-loop.md) FB8, FB9 | every business day, once something is live or being delivered: requests read, logged and answered |
| [play-mh4.md](play-mh4.md) | each quarter, on a new super harness, and on a new model |

## The run folder

Where the [glossary](../glossary.md)'s Run folder line puts it. At its top: `run.md` (mode, the current step
per harness, § Open questions) and `objective.md`. Every output a step names lands here.

## Reporting

Report as the step with its prefix, plus the ship stage (0 to 4, [glossary](../glossary.md)) on every
finish, handoff or status: "SH1 mh3.2, Push (2/4)". Never "done" without the step and the stage. Run local with bypass permissions; bypass never skips a STOP or a gate.
