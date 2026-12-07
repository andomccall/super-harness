# Glossary

## Labels
`mh1.1e` is mini harness 1, step 1, sub-step e. SH2 and SH3 labels always carry the prefix
(`SH2 mh1.3d`), because `mh1` alone means SH1. UH steps: `UH0.0` to `UH0.7`, all inside the UH0 Front door loop
(sub-steps `UH0.4a`, `UH0.7a`). `UH1` and `UH2` are loops, never steps. Running a mini harness by name (`mh1`,
`SH2 mh3`) runs every step and sub-step under it, in order. Labels are addresses for finding
and editing, never a menu to skip from.

## Label map

Pass 4: discovery and design fold into UH0; UH1 and UH2 become loops.

| Old (pass 2) | New | File |
|---|---|---|
| UH1 Discovery | UH0.4 to UH0.6 | [uh/uh0-discovery.md](uh/uh0-discovery.md) |
| UH1.1 Starting point | UH0.4 | [uh/uh0.4-starting-point.md](uh/uh0.4-starting-point.md) |
| UH1.2 Intake | UH0.5 | [uh/uh0.5-intake.md](uh/uh0.5-intake.md) |
| UH1.3 Interview | UH0.6 | [uh/uh0.6-interview.md](uh/uh0.6-interview.md) |
| UH2 Design | UH0.7 | [uh/uh0.7-design.md](uh/uh0.7-design.md) |

Sub-step letters carry over: `UH1.2q` is `UH0.5q`, `UH2j` is `UH0.7j`.

Pass 2 (from SH1):

| Old | New | File |
|---|---|---|
| SH1 mh1.1a Starting point | UH0.4 | [uh/uh0.4-starting-point.md](uh/uh0.4-starting-point.md) |
| SH1 mh1.1b Intake | UH0.5 | [uh/uh0.5-intake.md](uh/uh0.5-intake.md) |
| SH1 mh1.1c Interview | UH0.6 | [uh/uh0.6-interview.md](uh/uh0.6-interview.md) |
| SH1 mh1.1d Directions | UH0.7 Design | [uh/uh0.7-design.md](uh/uh0.7-design.md) |

Old numbered lines became letters in order: `mh1.1a3` is `UH0.4c`, `mh1.1b12` is `UH0.5l`.
SH1 mh1.1 keeps e, f, i and l; the gaps stay gaps (labels are addresses).

## The comms loop
`CM.1` Capture, `CM.2` Ingest, `CM.3` Parse, `CM.4` Push or pause, each with sub-steps (`CM.4b`): [uh/comms-loop.md](uh/comms-loop.md). Push: filed on its own, low risk. Pause: held in a review queue for a person's yes.

## The feedback loop
`FB1` to `FB10`: [uh/feedback-loop.md](uh/feedback-loop.md). Statuses the user sees: Submitted, Viewed, In progress, Answered, Done.

## Marks
- **[FIRM: ...]:** a value only the firm owner sets, with the default in force until they do.
- **[CLIENT: ...]:** a value only the client gives, asked at the next STOP.
- **[unknown]:** a number not found. Never a guess.

## Terms
- **UH, the ultra harness:** three loops, each made of micro loops. A run name,
  never a price: the price is a flat size tier (SH1 mh1.3b).
- **UH0 Front door:** UH0.0 to UH0.7, once per client: profile, CRM, objective, run mode,
  discovery, the picked look.
- **UH1 Win and build:** SH1 Build and SH2 Sales and marketing.
- **UH2 Scale:** SH3 Team and scale and SH4 Retain and expand; SH4 closes back to UH0 for the next build.
- **SH4 Retain and expand:** support, renewals, new builds and referrals after launch.
- **UH0 discovery (UH0.4 to UH0.6):** the core every client gets once, plus each harness's add-on ([uh/uh0-discovery.md](uh/uh0-discovery.md)).
- **Add-on:** a harness's own discovery files, run inside UH0 discovery only when that harness is in the mode.
- **UH0.7 Design:** the boards and the client's pick of the look ([uh/uh0.7-design.md](uh/uh0.7-design.md)).
- **SH, a super harness:** four mini harnesses in a ring, mh1 to mh4. SH1 Build, SH2 Sales and
  marketing, SH3 Team and scale, SH4 Retain and expand.
- **mh, a mini harness:** four steps, mhN.1 to mhN.4. SH1 mh1's add-on files (mh1.1e, mh1.1f,
  mh1.1i, mh1.1l) are sub-steps of mh1.1, and mh1.2c of mh1.2, never extra steps.
- **Price and terms:** the client's price for their own product: the model (how they charge), three rungs (Entry, Standard, Premium) each with the trade it makes, add-ons, a capped Priority, the terms, and the contract their buyers sign ([price/README.md](price/README.md)). Never the firm's price.
- **STOP:** Show The Owner Progress. A step that's genuinely a person's ([gates.md](gates.md)).
- **Gate:** an action no agent takes alone ([gates.md](gates.md)).
- **Override:** a logged line that lets a STOP be skipped ([uh/overrides.md](uh/overrides.md)).
- **Run folder:** `docs/clients/<slug>/` before signing, the client's repo after (a mode with no
  SH1 stays in `docs/clients/<slug>/`); `run.md` and `objective.md` at its top.
- **Open questions:** one place only, `run.md` § Open questions, each with a default (rule 14).
- **Objective:** the short term and long term lines every step serves ([uh/uh0.2-objective.md](uh/uh0.2-objective.md)).
- **Phase bar:** Prospect, Proposal sent, Contract sent, Contract signed, Payment received.
- **Three docs:** the canvas, the prototype, live vs design.
- **Verb sweep, replacement inventory, funnel sheet, OMI:** named checks; each has its file.
- **Lanes:** Pilot push and Full ring ([lanes.md](lanes.md)).
- **Mod:** a company's overlay on the play (a file in the run folder).
- **Company A:** the sample in examples. Swap in the real company.

## Shorthand
- `mhNgo`: run that mini to its end with no check-ins; STOPs and gates still hold.
- `SHgo`: run a whole super harness to its end the same way.
- `Ngo` (`4go`, `go4`): take the work to ship stage N (1 Branch, 2 Push, 3 Merge, 4 Deploy).
