# SH1: the Build super harness

Loop: UH1 Win and build ([index](../README.md)), with SH2.

SH1 takes one build from what exists today to live, then turns what it learned into rules.
Four mini harnesses, one file per step. This page is the index only; the detail is in the steps.
Shared rules live once: [rules](../rules.md), [gates](../gates.md), [lanes](../lanes.md),
[design rules](../design-rules.md), [glossary](../glossary.md).

## Before SH1: the UH0 Front door (UH0.0 to UH0.7, or UH0.8 Resume)

Every run starts at [UH0](../uh/README.md), whatever the mode: the public profile
([UH0.0](../uh/uh0.0-profile.md)), the client in the CRM
([UH0.1](../uh/uh0.1-crm.md)), the objective ([UH0.2](../uh/uh0.2-objective.md)), the run mode
([UH0.3](../uh/uh0.3-run-mode.md)). Then, once per client:

1. [UH0 discovery](../uh/uh0-discovery.md) core: [UH0.4 Starting point](../uh/uh0.4-starting-point.md),
   [UH0.5 Intake](../uh/uh0.5-intake.md), [UH0.6 Interview](../uh/uh0.6-interview.md).
2. SH1 mh1.1, SH1's discovery add-on: mh1.1e, mh1.1f, mh1.1i run inside UH0 discovery, after the core.
3. [UH0.7 Design](../uh/uh0.7-design.md): the boards and the client's pick (it waits on mh1.1i: a
   bought tool gets no board).
4. SH1 mh1.1l, the recommendation, then mh1.2 onward.

## Run modes

- **SH1 alone:** software only.
- **Any combination:** SH1 with SH2, SH3 or both, declared at UH0.3. One scope yes (mh1.3) covers the whole mix.
- **Order:** mh1.3 the scope yes, then mh2.1 to mh2.4, the design yes. Those two are [the go](../glossary.md):
  code starts after them, and mh1.4 (the Build Hub and decks) runs beside it, from the frozen design.
- **Lanes:** a Full ring item runs every step below; a Pilot push item runs the short path: mh2.1a0, mh3.1 to mh3.4, then [mh3.4c As built](mh3.4c-as-built.md). Neither lane skips SH1 or design ([rule 39](../rules.md)); SH2 follows when the mode has it.

## Steps

| mh1 Prelim | mh2 Design | mh3 Dev | mh4 Post |
|---|---|---|---|
| mh1.1 the add-on: | [mh2.1 Wireframes](mh2.1-wireframes.md) | [mh3.1 Branch](mh3.1-branch.md) | [mh4.1 Code and speed sweep](mh4.1-code-speed-sweep.md) |
| [mh1.1e People and access](mh1.1e-people-access.md) | [mh2.2 Prototype](mh2.2-prototype.md) | [mh3.2 Push](mh3.2-push.md) | [mh4.2 Security sweep](mh4.2-security-sweep.md) |
| [mh1.1f Replacement and migration](mh1.1f-replacement-migration.md) | [mh2.3 Walkthrough](mh2.3-walkthrough.md) | [mh3.3 Merge](mh3.3-merge.md) | [mh4.3 Post mortem](mh4.3-post-mortem.md) |
| [mh1.1i Type, buy, market](mh1.1i-type-buy-market.md) | [mh2.4 Freeze](mh2.4-freeze.md) | [mh3.4 Deploy](mh3.4-deploy.md) | [mh4.4 Upskill](mh4.4-upskill.md) |
| [mh1.1l Recommendation](mh1.1l-recommendation.md) | | [mh3.4c As built](mh3.4c-as-built.md) | [Scoreboard](scoreboard.md) |
| [mh1.1m Starter CRM](mh1.1m-starter-crm.md) (when the client has none) | | | |
| [mh1.2 Concept](mh1.2-concept.md), [plan template](plan-template.md) | | | |
| [mh1.2c Verb sweep](mh1.2c-verb-sweep.md) | | | |
| [mh1.3 Scope and running costs](mh1.3-scope.md) | | | |
| [mh1.4 Build Hub and decks](mh1.4-build-hub.md) (after mh2.4), [Build Hub](build-hub.md) | | | |

The mh1.1 letters a to d now live in UH0 discovery and UH0.7 (label map: [glossary](../glossary.md)).

## STOPs

| Step | Whose | The one thing they do |
|---|---|---|
| UH0.7 (before SH1) | the client | picks the look |
| mh1.3 | the client, or the operator's `4go` when the firm owner set it so ([gates](../gates.md)) | agrees the scope, the cut list and the running costs |
| mh2.4 | the client, or the operator's `4go` when the firm owner set it so ([gates](../gates.md)) | signs off the frozen design |
| mh3.1 to mh3.4 | per [gates](../gates.md) | says yes to a gated action |
| mh4.4 | the builder | approves the new rules |

Between mh4.2 and mh4.3, every build runs [the true-up](../uh/trueup.md) (TU): every ask from mail, calls,
design and the scope, checked against the live app. `/trueup` runs it any other time.

Every STOP ships a recap ([stop recap](../uh/stop-recap.md)). A STOP is skipped only with one
line in the run's `overrides.md` ([overrides](../uh/overrides.md)). No code before the go (mh1.3, then mh2.4); design (mh2) is not code and runs before it.

## Old labels (before 2.35.0)

Taken out, never reused. A row that logs one is history: nothing owes it.

| Old label | Where it went |
|---|---|
| SH1 mh1.3b1, b2, b4 to b8, d1 and e1 (price, size tier, term, payment terms) | out; whatever a builder and a client agree is one line in `business.md` ([business terms](../uh/business-terms.md)) |
| SH1 mh1.4a (contract, a1 to a7) and mh1.4d (its STOP recap) | out; the run folder moves at the go ([glossary](../glossary.md)) |
| SH1 mh1.4 Contract | SH1 mh1.4 Build Hub and decks: mh1.4b and mh1.4c, unchanged |
