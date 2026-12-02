# The ultra harness (UH): index

[Setup Code](setup-code.md) for anyone not on Claude Code yet, then UH0, UH1 and UH2, once per
client, then any combination of the super harnesses, declared in UH0.3. "Ultra harness" is a
run mode name, never a price.

| Step | File |
|---|---|
| UH0.0 The profile, from public sources, before the first meeting | [uh0.0-profile.md](uh0.0-profile.md) |
| UH0.1 The client in the CRM, on the phase bar | [uh0.1-crm.md](uh0.1-crm.md) |
| UH0.2 The objective, short and long term | [uh0.2-objective.md](uh0.2-objective.md) |
| UH0.3 The run mode | [uh0.3-run-mode.md](uh0.3-run-mode.md) |
| UH1 Discovery: the core, then each harness's add-on | [uh1-discovery.md](uh1-discovery.md) |
| UH1.1 The starting point | [uh1.1-starting-point.md](uh1.1-starting-point.md) |
| UH1.2 Intake | [uh1.2-intake.md](uh1.2-intake.md) |
| UH1.3 The interview | [uh1.3-interview.md](uh1.3-interview.md) |
| UH2 Design: the boards and the client's pick | [uh2-design.md](uh2-design.md) |
| Then SH1, SH2, SH3 in the UH0.3 order | [../sh1/](../sh1/README.md), [../sh2/](../sh2/README.md), [../sh3/](../sh3/README.md) |

## Used at every step

| File | When |
|---|---|
| [stop-recap.md](stop-recap.md) | every STOP ships a packet and a 60 second audio recap |
| [overrides.md](overrides.md) | a STOP is skipped on purpose |
| [setup-code.md](setup-code.md) | a person isn't on Claude Code yet (runs once, before UH0) |
| [play-mh4.md](play-mh4.md) | each quarter, on a new super harness, and on a new model |

## The run folder

`docs/clients/<slug>/` before signing, the client's repo after (a mode with no SH1 stays in
`docs/clients/<slug>/` for its whole life, UH0.1h). At its top: `run.md` (mode, the current step
per harness, § Open questions) and `objective.md`. Every output a step names lands here.

## Reporting

Every update is the step with its prefix: "UH1.2, next UH1.3", "SH2 mh1.4 STOP". Never "done"
without the step. Run local with bypass permissions; bypass never skips a STOP or a gate.
