# SH1 mh4.4 Upskill

Serves: both lines in `objective.md`. Turns this run's lessons into rules before the client's
next build starts, so the next short term line is reached with fewer misses.
Runs in: every mode with SH1; and each quarter as part of [SH4](../sh4/README.md), § In a quarter below. Entry: mh4.3 done, `sh1-post.md` exists; in a quarter, its `process.md`.
Agent: writer `scout` (diffs into `upskill.md`) · checker `critic` · gatekeeper: the main session
per `run.md` (the rule 28 block)
Skills: `observe` · `recap`
STOP: the builder approves the new rules

## Input
- `sh1-post.md`, `trueup.md` § Leaks, the company mod (`docs/sh/<company>.md`),
  [rules](../rules.md), the agent and skill files, [scoreboard.md](scoreboard.md)

## Do: rules (mh4.4a)
- mh4.4a1 Write each lesson from `sh1-post.md` as a diff to the company's mod: the line removed, the line added, the step it lands in.
- mh4.4a2 Write a lesson that holds for every company as a proposed diff to the play ([rules](../rules.md) or the step file), never applied here.
- mh4.4a3 Write skill and agent changes as diffs to their files, each naming the file that loads for this repo: project `.claude/agents/` first, then `~/.claude/agents/`, then the plugin. The four checkers load only from the plugin (rule 38), so a change to one goes there.
- mh4.4a3b Carry each change in `trueup.md` § Leaks into the packet; none is written twice.
- mh4.4a4 Grep every agent and skill file for the opposite instruction to each change ([rule 36](../rules.md)).
- mh4.4a5 Never edit the "never merges to main" lines in `.claude/agents/*.md`.

## Do: the scoreboard row (mh4.4b)
- mh4.4b1 Add one row to [scoreboard.md](scoreboard.md) from the numbers in `sh1-post.md`.

## Do: the two week gate (mh4.4c)
- mh4.4c1 The gatekeeper reads the live date in `run.md` and today's date.
- mh4.4c2 Until mh4.4 closes, the gatekeeper keeps this run as the top line of the client's status.
- mh4.4c3 The gatekeeper blocks the client's next build from starting SH1 mh1.1 until this mh4.4 closes ([rule 28](../rules.md)).
- mh4.4c4 Past two weeks from the live date with mh4.4 open, the gatekeeper names it in the next status as overdue, with the days.

## Do: the STOP (mh4.4d)
- mh4.4d1 Write the STOP packet and recap ([stop recap](../uh/stop-recap.md)) with the diffs in the packet.
- mh4.4d2 Apply only the diffs the builder approves; record the approval, the date and the plugin version each one shipped in (a diff to the mod or to a repo's own agent file: its commit). mh4.4 stays open until every yes has one.

## In a quarter
- Run mh4.4a and mh4.4d only, last in [the quarter pass](../sh4/README.md). The scoreboard row (mh4.4b) and the gate (mh4.4c) belong to a build.
- Wherever this file says `sh1-post.md`, read that quarter's `process.md`, `sweep.md` and `security.md` in `<run>/sh4/quarters/YYYY-QN/`, whichever exist. The closed build's `sh1-post.md` isn't read again. `trueup.md` § Leaks is read as it stands.
- Write `upskill.md` in that folder and the packet as `stop-mh4.4-YYYY-QN.md` with its recap, never over the close's own.
- With nothing to change, `upskill.md` says so and there's no STOP to send.

## Output
- the STOP packet and recap, `stop-mh4.4.md` ([stop recap](../uh/stop-recap.md))
- `upskill.md` in the run folder: the diffs (mod, play, skills, agents) with the builder's
  verdict on each and the version or commit each yes shipped in; the scoreboard row; mh4.4 closed date in `run.md`

## Exit
- every lesson in `sh1-post.md` and every leak in `trueup.md` has a diff or a line on why not
- the STOP recap exists (in a quarter, only when there's a diff to approve)
- no play diff was applied without the builder's approval
- every approved diff names the plugin version or commit it shipped in, and the change is there
- close only: the scoreboard row exists, with every column filled or "[unknown]"
- close only: the closed date is in `run.md`; the scoreboard shows the days from mh3.4
- close only: the client's next build has no SH1 mh1.1 output dated before this close, unless an `overrides.md` line says so; checked by grepping every run folder and plan file in the client's repo for mh1.1 output dated before the close
