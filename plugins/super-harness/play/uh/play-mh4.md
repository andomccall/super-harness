# The play's own mh4, and the new model pass

Serves: both lines in every client's `objective.md`: a play that drifts slows every short term
line and repeats the same misses across the long term ones.
Runs in: every quarter, whenever a super harness is added or rewritten, and the day a new model
ships (rule 29). Not part of a client run. Entry: the last audit file, and every queued mh4.4 diff.
Agent: writer: the main session (needs Write for the audit file and Edit for the patch) ·
checker `critic` (a checker that wrote none of the play)
Skills: `critic` · `observe` · `hygiene` · `sh-sync`
STOP: the builder approves the patch

## Input
- the SH1 and SH2 scoreboards, SH3's quarter files (SH3 mh4.1), each run's `<run>/sh4/quarters/`, our own run
  (`docs/sh/runs/own/`, [SH4](../sh4/README.md)), every run's `upskill.md`, the play files, `.claude/agents/`
  and the skills folder

## The quarterly pass
- Score: read the scoreboards and the quarter files above across runs. What got slower, what keeps coming back.
- Run `scripts/check-run.mjs` on every run folder and table the misses by kind; a kind over 5
  across runs gets a diff. A build past mh4.4 with no scoreboard row is a finding, and its row is
  written before the grade is recorded.
- Agents: run `/observe agents` over every run folder, since the last report's date, or take the report SH4 mh4.2 saved this quarter. The report goes in the firm's private repo, never this one. The agent it names gets its instructions fixed first, as a diff in this patch. Named twice running: the last fix didn't land.
- Queue: collect every mh4.4 diff the runs proposed since the last pass, and every node's `sh-propose` file (`sh-sync`).
- Hygiene: run `/hygiene skills agents` ([the hygiene harness](hygiene.md)) on the hub; its findings join the queue.
- Critic: grade every super harness cold against the six principles:
  index files, every step tied to the
  objective, agent and skills named, every file under 100 lines (generated files exempt), an output and an exit on every
  step, each harness runs alone. Plus one Company A run with numbers, checked like a real run.
- Grep every agent and skill file for an instruction that contradicts a rule (the design agent's
  "never invent a look" once cancelled three directions).
- Check each step's named agent and skills against what its Do lines need.
- Check every compliance rule that names a vertical has a template module for it (T5, in-home sales: `customer-terms.md` § 3f).
- Read `lessons.md`: any id used twice is a repeat miss; fix the edit that didn't land first.
- Any reorder updates `uh0.3-run-mode.md` § The order in the same commit; grep every place that states run order, not just the labels.
- After any step moves, list every step whose Entry names it and walk each mode's order on paper to confirm the Entry still comes earlier.
- Patch: rewrite to fit, as a diff. Log a line in the firm's harness change log. A Book diff is
  scoped by section, never by line: the chapter text, its diagram, its Company A run, the
  registry rows and the agent payload together. Book parts copied from the registry are
  regenerated whole. Count STOPs by grepping every `STOP:` header that isn't "none", devices included.

## The new model pass
- Read the model's release notes, specs and prompting guidance from the source.
- Diff every place the play, skills, agent files and CLAUDE.md conflict with it.
- Patch, then rerun the critic on one live run and compare against the last grade.

## Output
- `audit-<date>.md` beside the play: the grade, the gaps, the patch
- the STOP packet and recap for the builder ([stop recap](stop-recap.md))

## Exit
- for every step, the named agent has the tools the Do lines need (Write, Bash, browser), and
  every named skill's lists match the step's; a mismatch is a finding, fixed before the grade is recorded
- the grade is recorded, against the last one
- every queued mh4.4 diff, `sh-propose` file and hygiene finding is applied, merged into another, or declined with a reason
- the agent scores ran, and the agent they name has a diff in the patch or a line on why not; "too few to call" is an answer
- every command in the audit file is pasted exactly as run, with its output
- the STOP recap exists, and the builder's yes on the patch, dated
