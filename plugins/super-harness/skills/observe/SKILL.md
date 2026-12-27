---
name: observe
description: "The observer pass for a Super Harness run: a two-sided mirror on how the run was built, not what it built, written as a dated Patterns and Gaps note. Use for \"/observe\", \"/observe agents\" (agent scores) or \"where did this run leak\"."
---

# Observe: the mirror on how the run was built

The checkers grade the product; this grades the process. Name what worked as loudly as what
leaked, cite evidence for every line, keep it short. No em or en dashes.
First line back, before running: one plain sentence on what this checks.

## Gather
1. The run's `run.md` § Step log. Run `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/check-run.mjs <run.md>`
   for the steps that skipped a writer, skill, checker or visual check.
2. `git log --since=<run start>` in the build repo: reverts, repeat fixes, PRs that bounced.
3. Every checker verdict that failed, and what fixed it.
4. `${CLAUDE_PLUGIN_ROOT}/play/lessons.md`: a miss that reuses a lesson id is a repeat.

## Write
`observation-<YYYY-MM-DD>.md` in the run folder: Working (3), Leaks (3, each tagged
[builder], [claude] or [shared], with its cost and evidence), One change each, and the lesson
ids hit. In an SH4 quarter, read only that quarter's rows and write `process.md` in
`<run>/sh4/quarters/YYYY-QN/` instead (`play/sh4/README.md` § The quarter pass). Give the same in chat, highest value change first. Read only otherwise.

## Score the agents (`/observe agents`)
1. `git fetch`, then get every `run.md` with a Step log, branches included, into one scratch folder
   with their run folders intact, each with its `sh1-post.md` and `trueup/` folder where it has them. Read `origin/main`, never an old checkout.
2. Run `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/agent-scores.mjs <folder> --since <the last report's date>`.
   No last report: leave `--since` out. Add `--lessons` for each other copy of the lessons table.
3. Save it as `docs/sh/scores/agents-<YYYY-MM-DD>.md` in the firm's private repo. It names clients.
4. In chat: the pick in the report's own words, its count, the lessons. Change no number and no agent file.

## Where it runs
SH1 mh4.3 and mh4.4, SH2 mh4.2, SH3 mh4.3, the SH4 quarter pass, and the play's own mh4. It reads the run's Step log, git history, the checker verdicts and lessons.md.
