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
- the checks the checker rejects on, each one testable on paper; the writer's hand-off answers each in an "Exit check:" block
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
- A change to the Step log's shape lands with a fixture run that exercises every new branch
  (`play/scripts/fixtures/`), a grep of every `run.md`, skill and agent for the old shape, and
  every copy of the play synced in the same diff.
- The named agent has the tools its Do lines need (Write for a new file, Bash, the browser).
- A skill holds tools and commands only. Its lists, counts and slide orders come from the step
  that calls it. Where a skill and a step differ, the step wins and the skill is the bug, fixed
  in the same pass (rule 36).
- A rule lives in one file. Every other file links to it, never copies it.
- An Entry may only name an output of a step that comes earlier in every mode that runs it.
- A step that marks other steps met carries a closed table, per step, of what counts as met, what
  makes it past, and whose yes to that step's own question, and pastes the evidence into its
  Output so a read-only checker can verify it. A step that changes where a run starts lands with
  `uh0.3` § The order and every Runs in line that says "first" or "every run" (critic, UH0.8, 2026-12-08).
- A step that adds a status other steps can carry (met, past, moot) updates every rule and skill
  line that names the old statuses, in the same diff (critic, UH0.8 round 2, 2026-12-08).
- A condition on a shared rule lands in the rule's own file, and every Do line that carries out
  that rule links to it in the same diff (critic, UH0.8 round 3, 2026-12-08).
- A data condition from one harness holds back that harness's subfolder, never the whole run
  folder (critic, UH0.8 round 4, 2026-12-08).
- A Do line that tests a live system says which copy it runs on and what it must never touch. A step with
  blocking lines marks each one, and its Exit adds no others (critic, SH1 mh4.2, 2026-12-25).
- The objective line is specific to the step, never "supports the objective".
- No em or en dashes. Contractions fine. Light theme only for anything visual.

## The run folder (outputs land here)

Where the [glossary](glossary.md)'s Run folder line puts it. One `run.md` at its top: the mode (which
SHs), the current step per SH, § Open questions (the only place for them, rule 14) and § Decisions (what each answer settled), both
in the shape of [questions.md](questions.md) § Tables, the link to `objective.md`, the line `Lock: open from YYYY-MM-DD` when any step ran in open mode (rule 51; those rows end their Writer cell with `(open)`), and § Step log (rule 38), one row per step run:

| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|---|---|
| 2027-01-04 | 14:05 | 14:31 | UH0.7 | `design` | `directions` | `critic` · r1 fail (work: two looks too alike), r2 pass | L-r3 (each look differs in layout, not color) | `directions.md` |
| 2027-01-04 | 14:32 | 15:10 | UH0.7 STOP: yes | the client | none | none | none | the picked look |

Start and End are local clock time, HH:MM, with the UTC offset once in the header. Date is the
day of Start. The main session writes the row the moment it spawns the writer (or starts the step
itself, as at UH0.1 or under the rule 38 flex once `/harness-off` is typed), with Start from `date +%H:%M` and End blank; it
fills End from `date +%H:%M` in the same edit that records the last pass, after any fixes it makes
on that pass. A STOP's row runs from when the packet or option box is sent to the person's answer;
a wait for an answer mid-step gets its own row, its Step starting "waiting:", and a wait inside a
step's span is taken out of agent time, not added to it. An End on a later day carries its date
(`2026-12-06 10:00`); an End earlier than its Start with no date crossed one midnight. A step still
running has its End blank and "pending" in its Checker cell. A time read back from a transcript or
a commit, not logged as it happened, starts with `~` (`~14:05`). Nothing is totaled by hand:
`play/scripts/check-run.mjs` prints the `time:` line under the misses (wall clock, the time agents were busy,
the work agents did with parallel rows added up, the time waiting on a person, and the time no row
covers), and `--json` gives the same, row by row, for analytics. Rows dated before 2026-12-07
aren't held to the times; a run started before then adds the two columns at its next row and
leaves its old rows' cells blank.

A row run in a quarter pass has "quarter YYYY-QN" in its Step cell, and a monthly row "month YYYY-MM"
([SH4](sh4/README.md) § The quarter pass). `check-run.mjs` and `agent-scores.mjs` read each period as its own pass.

From 2027-01-01 (rule 38f) every verdict carries its round, `r1 pass` or `r1 fail`, and a later row
for the same step carries on the count. Every fail opens with its reason, which the checker gives:
`work` (the output was wrong or short), `logging` (only the row, a link or a filed copy was missing)
or `handoff from design` (what that agent handed over didn't fit). Lesson is never blank: an id from
[lessons.md](lessons.md), a run id with its words (`L-r3 (...)`), or `none`; a fail for `work` or
`handoff` needs an id. Write it exactly: `(work: ...)`, `(logging: ...)`, `(handoff from <agent>: ...)`, or
`(work, handoff from design: ...)`. Nothing else counts. A checker named outside parentheses needs a
numbered verdict. A later row keeps the step's own words. A run started before then with no Lesson column adds it at its next row and
leaves its old cells blank. `play/scripts/agent-scores.mjs` scores each agent's instructions from these cells.

An agent the project swapped in for a role (rule 51) is logged as `` `her-agent` as `design` ``; that isn't a difference, and `agent-scores.mjs`
charges it, never the play's `design`.

A row whose Writer or Skills differ from the step file says why in the Output cell (a tool the
agent lacks, a skill that doesn't exist yet). A step re-run adds a row; nothing is edited out.
