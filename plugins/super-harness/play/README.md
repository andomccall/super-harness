# The Super Harness: index

The whole play, as a table of contents. Detail lives in the step files; every step names its
objective, agent, skills, output and exit ([template](step-template.md)). Play v3.

## The ultra harness: three loops, each made of micro loops

Index: [uh/README.md](uh/README.md).

| Loop | What it does | Its micro loops |
|---|---|---|
| **UH0 Front door** | the client, the objective, discovery and the picked look, once per client | UH0.0 to UH0.7, below (UH0.8 for work that's live, in use or already agreed, with no run file) |
| **UH1 Win and build** | win the client and build the software | [SH1 Build](sh1/README.md), [SH2 Sales and marketing](sh2/README.md) |
| **UH2 Scale** | run the organization, and check the work: delivered, safe, tidy, done by our own process | [SH3 Team and scale](sh3/README.md), [SH4 Assurance](sh4/README.md) |

The play isn't legal, tax or financial advice: each business makes those calls with its own advisers. The next build starts back at UH0. SH1, SH2 and SH3 run alone or in any
combination, declared at UH0.3; SH4 runs once something is live or being delivered. "Ultra harness" names the run.

## UH0 Front door

[Setup Code](uh/setup-code.md) first for anyone not on Claude Code. [Team setup](uh/team-setup.md): the owner right after UH0.1, the rest of the team once people and access are written, everyone on the same commands (`/uh`, `/sh1` to `/sh4`, `/4go`, `/team`). Then, once per client:

| Step | What it settles | File |
|---|---|---|
| UH0.0 | The profile: company, team, reviews, brand, social reach against competitors, before the first meeting | [uh/uh0.0-profile.md](uh/uh0.0-profile.md) |
| UH0.1 | The client in the firm's CRM, on the phase bar, and their mod | [uh/uh0.1-crm.md](uh/uh0.1-crm.md) |
| UH0.2 | The objective: short term and up to 12 months | [uh/uh0.2-objective.md](uh/uh0.2-objective.md) |
| UH0.3 | The run mode: which super harnesses, in what order | [uh/uh0.3-run-mode.md](uh/uh0.3-run-mode.md) |
| UH0.4 to UH0.6 | Discovery: the starting point, intake, the interview, then each harness's add-on | [uh/uh0-discovery.md](uh/uh0-discovery.md) |
| UH0.7 | Design: the boards, and the client picks the look | [uh/uh0.7-design.md](uh/uh0.7-design.md) |
| UH0.8 | Resume: work that's live, in use or already agreed, with no run file, marked met, past or owed from evidence | [uh/uh0.8-resume.md](uh/uh0.8-resume.md) |

## Shared, written once

| File | Holds |
|---|---|
| [rules.md](rules.md) | the agent rules, numbered |
| [gates.md](gates.md) | every STOP and gate, and whose yes |
| [questions.md](questions.md) | how questions are asked, kept and brought back: talk or instruction, the batch, § Open questions and § Decisions, the weekly review, the side chat |
| [lanes.md](lanes.md) | Pilot push and Full ring |
| [templates/customer-terms.md](templates/customer-terms.md) | the contract the business's own customers sign, by price model |
| [efficiency.md](efficiency.md) | fewer PRs, builds and tokens: batch features onto one PR, build a Preview only when someone will look at it, and when not to batch |
| [step-registry.md](step-registry.md) | every step in one table: writer, checkers, skills, tools, templates, design, STOP, output; generated; print one row with `scripts/play-registry.mjs --row <label>` (rule 52) |
| [step-template.md](step-template.md) | the shape of every step file |
| [design-rules.md](design-rules.md) | the look, readability, single line rows |
| [price/README.md](price/README.md) | the business's own price and terms, for its own customers: market, model, three rungs, terms, the contract its buyers sign. It gates nothing |
| [glossary.md](glossary.md) | labels, shorthand, terms |
| [uh/overrides.md](uh/overrides.md) | how a STOP gets skipped on purpose |
| [uh/stop-recap.md](uh/stop-recap.md) | the STOP packet at every STOP (no audio) |
| [uh/setup-code.md](uh/setup-code.md) | setting up a person on Claude Code |
| [uh/team-setup.md](uh/team-setup.md) | the owner first, then the team, and the command card everyone runs |
| [uh/client-mini.md](uh/client-mini.md) | setting up the client's own build machine, the operator's own mini, and reaching any mini from the laptop (Tailscale, ssh, Claude Duet) |
| [uh/play-mh4.md](uh/play-mh4.md) | the play's own post, and the new model pass |
| [uh/business-setup.md](uh/business-setup.md) | business setup: the entity, cap table, bank account, books, Stripe, domain and email, before the step that needs each |
| [templates/cookie-consent.md](templates/cookie-consent.md) | the cookie banner and policy for any app or site with non-essential cookies |
| [uh/feedback-loop.md](uh/feedback-loop.md) | the feedback loop: a button in every app sends a note and screenshot to the builder's CRM, with status and replies back to the user; and every client's requests, read each business day |
| [../skills/audit/SKILL.md](../skills/audit/SKILL.md) | the audit (`/audit`): read only, every build against the play, HAVE, PARTIAL or MISSING with evidence, the top 5 gaps; the Book's Audit button |
| [uh/trueup.md](uh/trueup.md) | the true-up (`/trueup`): every ask from mail, calls, design and the scope against the live app; what's outstanding, what was missed, the fix and the leak |
| [uh/comms-loop.md](uh/comms-loop.md) | the comms loop: every call, meeting, email and share captured, ingested, parsed, then pushed or paused for a yes |

## The super harnesses

Each is a ring of four mini harnesses, mh1 to mh4.

| Harness | For | Index |
|---|---|---|
| SH1 Build | software: prelim (after UH0 discovery and UH0.7), design, dev, post | [sh1/README.md](sh1/README.md) |
| SH2 Sales and marketing | win the client, deliver, turn the result into the next client | [sh2/README.md](sh2/README.md) |
| SH3 Team and scale | the organization: GCCO, money, compliance, people | [sh3/README.md](sh3/README.md) |
| SH4 Assurance | check the work: True-up, Security, Hygiene, Process adherence | [sh4/README.md](sh4/README.md) |

## Companies

Each company runs this play plus its own mod, a short overlay file in its run folder. The run
log lives in the CRM (default: `crm.md` in the run folder).

## Reading order for an agent

1. This file. 2. The step's row in [step-registry.md](step-registry.md) (`scripts/play-registry.mjs --row <label>`), to find the step and what it loads. 3. The
run's `run.md` and `objective.md`. 4. The company's mod. 5. The step file for the step you're on,
and the shared files its registry row and its own lines link. Nothing else.

Then run that one step as its file says: its skills called, its writer and checker spawned, one
row in `run.md` § Step log ([rule 38](rules.md)). One step at a time, never a batch of step files
read and written in one pass.
