# The step file template

Every step file in `docs/sh/uh/`, `sh1/`, `sh2/`, `sh3/` and `sh4/` uses this shape, in this order.
100 lines max. A step that won't fit splits into sub-step files (`mh1.1e-people-access.md`).
Labels are addresses (rule 30): every sub-step keeps its label.

```markdown
# UH0.7 Design

Serves: short, long or both (`objective.md`). In one line: how this step moves that line, for
this kind of build.
Runs in: which run modes include it (alone, any combo). Entry: what must exist first.
Agent: writer `design` · checker `critic` · visual check on the `design` part ([rule 40](rules.md)): `design:accessibility-review`, `design:design-critique`
Skills: `directions` · plus any named skill, real ones only
STOP: none | who decides, and the one thing they do
Tools: optional: each connector or service the step needs (`Vercel`, `Plaid`); none, leave it out
Templates: optional: each template the step fills that its body doesn't link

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
- The [registry](step-registry.md) is built from these headers by `scripts/play-registry.mjs`, which also lints the play: every file in a step folder is a step, a board or on its named list of non-steps; headers and sections present, with an Entry on the Runs in line or its own; a STOP is "none" or names a decider, with no third form; a writer agent named (or a session writer on its named list); a checker that isn't the writer; agents, skills and plugin skills real on this machine; rule 40 checkers when `design` writes; a STOP packet and recap in Output for every STOP (rule 19); step and sub-step labels unique and in order; no file read before the step that writes it; links resolve and no em or en dashes in any play file. Label citations no step defines are warnings. CI runs `--check --no-home` on every PR that touches the play; run it without `--no-home` locally before the PR. Ship only on "ok". Never edit `step-registry.md` by hand.

- One instruction per line. A verb first. No "consider", "as needed", "where relevant".
- Every step has an Output (a file path) and an Exit (testable checks). No exceptions.
- A file a step writes goes in that step's Output and Exit in the same diff; a mention in Input doesn't count.
- Every Rule in a device has a matching Exit line.
- A checker named in an Exit has that check in its own agent file, and a one-copy rule list if it checks line by line.
- An Exit that says "before the step that needs it" names that step's label.
- An Exit that depends on a later STOP sits in that STOP's step, never in the step that runs before it.
- A decision handed to a STOP is an edit to that STOP's file and to `gates.md` in the same diff; a client's decision never rides on a STOP where the builder decides.
- Every Serves line names the objective line it moves: short, long or both.
- Every agent, skill and device a new step names gets that step added to its own description and scope lines in the same diff.
- A draft harness's diff touches only its own folder until the play's mh4 STOP; a change to a live step, template, gate or agent file rides in that STOP's packet and lands in the approving commit.
- A change to a file outside the repo (`~/.claude/agents`, skills) rides in the packet as exact before and after text in the audit file, so the checker grades the words the approving commit applies.
- Name the agent and skills by their real names; every one named must exist. A plugin skill
  (`plugin:skill`) is named plainly once it's listed in a session; a session that lacks it says
  so in the Step log row and goes on. Check the whole run with `node play/scripts/check-run.mjs <run.md>` (in the plugin, under `${CLAUDE_PLUGIN_ROOT}`).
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

| Date | Step | Writer | Skills called | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|
| 2026-12-02 | UH0.7 | `design` | `directions` | `critic` · pass | none | `directions.md` |

A row whose Writer or Skills differ from the step file says why in the Output cell (a tool the
agent lacks, a skill that doesn't exist yet). A step re-run adds a row; nothing is edited out.
