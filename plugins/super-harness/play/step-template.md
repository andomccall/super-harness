# The step file template

Every step file in `docs/sh/uh/`, `sh1/`, `sh2/` and `sh3/` uses this shape, in this order.
100 lines max. A step that won't fit splits into sub-step files (`mh1.1e-people-access.md`).
Labels are addresses (rule 30): every sub-step keeps its label.

```markdown
# UH0.7 Design

Serves: short, long or both (`objective.md`). In one line: how this step moves that line, for
this kind of build.
Runs in: which run modes include it (alone, any combo). Entry: what must exist first.
Agent: writer `design` · checker `critic`
Skills: `directions` · plus any named skill, real ones only
STOP: none | who decides, and the one thing they do

## Input
- files read, by path, from the run folder

## Do
- UH0.7a ... one instruction per line, specific, no "as needed"
- UH0.7b ...

## Output
- the file this step writes, by path in the run folder (`docs/clients/<slug>/...`); a STOP
  adds `stop-<step>.md` and its recap

## Exit
- the checks the checker rejects on, each one testable on paper
```

## Rules for writing one

- One instruction per line. A verb first. No "consider", "as needed", "where relevant".
- Every step has an Output (a file path) and an Exit (testable checks). No exceptions.
- Every Serves line names the objective line it moves: short, long or both.
- Name the agent and skills by their real names; every one named must exist. A plugin skill not
  proven in a dry run: `name (unverified)`.
- The named agent has the tools its Do lines need (Write for a new file, Bash, the browser).
- A skill holds tools and commands only. Its lists, counts and slide orders come from the step
  that calls it. Where a skill and a step differ, the step wins and the skill is the bug, fixed
  in the same pass (rule 36).
- A rule lives in one file. Every other file links to it, never copies it.
- An Entry may only name an output of a step that comes earlier in every mode that runs it.
- The objective line is specific to the step, never "supports the objective".
- No em or en dashes. Contractions fine. Light theme only for anything visual.

## The run folder (outputs land here)

`docs/clients/<slug>/` before signing, the client's repo after; a mode with no SH1 stays in
`docs/clients/<slug>/` ([UH0.1h](uh/uh0.1-crm.md)). One `run.md` at its top: the mode (which
SHs), the current step per SH, § Open questions (the only place for them, rule 14), the
link to `objective.md`, and § Step log (rule 38), one row per step run:

| Date | Step | Writer | Skills called | Checker · verdict | Output |
|---|---|---|---|---|---|
| 2026-12-02 | UH0.7 | `design` | `directions` | `critic` · pass | `directions.md` |

A row whose Writer or Skills differ from the step file says why in the Output cell (a tool the
agent lacks, a skill that doesn't exist yet). A step re-run adds a row; nothing is edited out.
