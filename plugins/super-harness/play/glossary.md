# Glossary

## Labels
`mh1.1e` is mini harness 1, step 1, sub-step e. SH2 and SH3 labels always carry the prefix
(`SH2 mh1.3d`), because `mh1` alone means SH1. UH steps: `UH0.1` to `UH0.3`, `UH1.1` to `UH1.3`
(sub-steps `UH1.1a`), and `UH2` (sub-steps `UH2a`). Running a mini harness by name (`mh1`,
`SH2 mh3`) runs every step and sub-step under it, in order. Labels are addresses for finding
and editing, never a menu to skip from.

## Label map (play v2, pass 2)

| Old | New | File |
|---|---|---|
| SH1 mh1.1a Starting point | UH1.1 | [uh/uh1.1-starting-point.md](uh/uh1.1-starting-point.md) |
| SH1 mh1.1b Intake | UH1.2 | [uh/uh1.2-intake.md](uh/uh1.2-intake.md) |
| SH1 mh1.1c Interview | UH1.3 | [uh/uh1.3-interview.md](uh/uh1.3-interview.md) |
| SH1 mh1.1d Directions | UH2 Design | [uh/uh2-design.md](uh/uh2-design.md) |

Old numbered lines became letters in order: `mh1.1a3` is `UH1.1c`, `mh1.1b12` is `UH1.2l`.
SH1 mh1.1 keeps e, f, i and l; the gaps stay gaps (labels are addresses).

## Marks
- **[FIRM: ...]:** a value only the firm owner sets, with the default in force until they do.
- **[CLIENT: ...]:** a value only the client gives, asked at the next STOP.
- **[unknown]:** a number not found. Never a guess.

## Terms
- **UH, the ultra harness:** UH0, UH1 and UH2 plus any combination of the super harnesses. A run
  mode name, never a price: the price is a flat size tier (SH1 mh1.3b).
- **UH1 Discovery:** the core every client gets once, plus each harness's add-on ([uh/uh1-discovery.md](uh/uh1-discovery.md)).
- **Add-on:** a harness's own discovery files, run inside UH1 only when that harness is in the mode.
- **UH2 Design:** the boards and the client's pick of the look ([uh/uh2-design.md](uh/uh2-design.md)).
- **SH, a super harness:** four mini harnesses in a ring, mh1 to mh4. SH1 Build, SH2 Sales and
  marketing, SH3 Team and scale.
- **mh, a mini harness:** four steps, mhN.1 to mhN.4. SH1 mh1's add-on files (mh1.1e, mh1.1f,
  mh1.1i, mh1.1l) are sub-steps of mh1.1, and mh1.2c of mh1.2, never extra steps.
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
- `Ngo` (`4go`, `go4`): take the work to ship stage N; see `~/.claude/CLAUDE.md`.
