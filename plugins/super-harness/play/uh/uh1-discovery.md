# UH1 Discovery: index

Serves: both lines in `objective.md`. One discovery per client, before any super harness, so
sales, marketing, the build and the org all start from the same evidence. A
solo super harness left room for things to be left out, and discovery is critical for sales and
marketing too.
Runs in: every run, every mode, after UH0.3 and before [UH2](uh2-design.md). Entry: UH0.3 done.
Agent: per step (writer `scout` on the core; each add-on names its own) · checker `critic`
Skills: `discovery`
STOP: none (the access asks in UH1.2q are the firm owner's sends)

## Input
- `run.md` (the mode), `objective.md`, the company mod

## The core (every client)

| Step | Covers | File |
|---|---|---|
| UH1.1 | the stage, the asset inventory, regulated data | [uh1.1-starting-point.md](uh1.1-starting-point.md) |
| UH1.2 | code, docs, calls, live systems, the stack map, data counts, people, access asks | [uh1.2-intake.md](uh1.2-intake.md) |
| UH1.3 | the interview: every gap, the surfaces, the brand | [uh1.3-interview.md](uh1.3-interview.md) |

## The add-ons (only for the harnesses in the mode)

| Harness | Add-on | Files |
|---|---|---|
| SH1 | people and access, replacement and migration, type, build or buy, market | [mh1.1e](../sh1/mh1.1e-people-access.md), [mh1.1f](../sh1/mh1.1f-replacement-migration.md), [mh1.1i](../sh1/mh1.1i-type-buy-market.md) |
| SH2 | buyer, audience, past deals, channels | [SH2 mh1.0 add-on](../sh2/mh1.0-discovery-addon.md) |
| SH3 | org, money, compliance intake | [SH3 mh1.0](../sh3/mh1.0-entry.md) |

Each add-on runs after the core and reads its outputs; none redoes a core sweep. Its interview
questions join the UH1.3 batch when they're known before the call.

## Rules

- One discovery per client, ever. A harness added later runs only its add-on, and refreshes the
  stack map rows it touches from the live systems.
- UH2 starts when the core is done and, with SH1 in the mode, SH1 mh1.1i is done (a bought tool gets no board).

## Output
- `<run>/starting-point.md`, `intake.md`, `interview.md`, then each add-on's files

## Exit (UH1 as a whole)
- the three core outputs exist and pass their own exits
- every harness in the mode has its add-on outputs; no harness outside the mode has any
- `run.md` names the next step: UH2
