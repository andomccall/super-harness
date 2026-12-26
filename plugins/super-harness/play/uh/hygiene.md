# The hygiene harness (HH): what a slammed operator stops updating

Serves: both lines in `objective.md`, on every run at once: a machine with room on its disk, no
loop spinning unwatched, agents and skills each mapped to one job, and client asks that reach
the CRM, and each build aimed at a locked goal with one go window, so the next build step never waits on clutter.
Runs in: not part of a client run; on any machine running the play (the laptop and every client
mini), on command (`/hygiene`, or the Book's Hygiene button), each quarter ([SH4](../sh4/README.md) mh3), and at every play mh4 (uh/play-mh4.md).
Entry: this plugin installed on the machine, and the newest `~/.hygiene/` file when
one exists.
Agent: writers `operator` (space, runs, files), `observer` (memory, agents, skills, prompts, focus), `scout` (crm), each module run from the hygiene skill · checker `critic` (the decision list and every proposal)
Skills: `hygiene` · `sh-propose` (when a finding changes the play itself)
STOP: none; gates: everything outside a module's safe list, as the skill's Rules 2, 3 and 5 name
it (backups, data, anything a session may be using, production, a schedule, a key, a deletion the
deny list blocks). Each goes on the decision list for the operator's yes.

## Input
- the newest `~/.hygiene/YYYY-MM-DD.md` and any `pending-*.md` beside it
- this machine: disk, schedulers, `~/.claude/` (agents, skills, memory, transcripts), `~/dev`

## Do
- HH1 Read the newest log first and re-check every deferred line before anything new.
- HH2 Write `progress.json` (`scripts/progress.py start`) so the Hygiene panel shows
  each module queued.
- HH3 Run each module asked for, in the skill's order: space, runs, files, memory, agents,
  skills, crm, prompts, focus. The writer named in the Agent line for that module reads its file in
  `skills/hygiene/modules/` and runs it (`<plugin>` in a command is the plugin's folder: give the writer its path); `progress.py begin` and `end` around each one.
- HH4 Act on each module's safe list without asking; measure before and after.
- HH5 Put everything else on one numbered decision list: what, size or count,
  recommendation, why.
- HH6 For each finding that changes the play (a step file, an agent or a skill in this
  plugin), write one proposal with `sh-propose`; never edit the installed plugin.
- HH7 Hand the decision list and the proposals to `critic`; a fail goes back to the writer,
  then a re-check.
- HH8 Append the run to `~/.hygiene/YYYY-MM-DD.md` and close `progress.json`
  (`progress.py done --decisions <file>`).

## Rules
- The skill's Rules (`skills/hygiene/SKILL.md` § Rules) hold for every module; each has its Exit
  line below.

## Output
- `~/.hygiene/YYYY-MM-DD.md`: before and after numbers, auto-fixed, decided,
  deferred
- `~/.hygiene/progress.json`: each module's status, found, fixed, open, and the
  decision list
- `~/.sh-inbox/YYYY-MM-DD-<slug>.md`: one per play-level finding (`sh-propose`)
- `~/.hygiene/pending-YYYY-MM-DD.md`: a headless run's decision list

## Exit
- Every module asked for has a row in the log with found, fixed and open, each a number.
- Every deferred line from the last log is re-checked: closed, or carried with its age.
- Nothing outside a safe list was deleted, unloaded or scheduled without a logged yes.
- No customer name appears in the log, the decision list or a proposal.
- Every leftover names the run that left it and its cleanup fix.
- Every play-level finding has its own `~/.sh-inbox/` proposal; the plugin's files are
  unchanged on this machine.
- `progress.json` reads `done` with one row per module run.
- Every finding carries a number (Rule 1), and the before and after are measured.
- A headless run acted on safe lists only and left its decision list in `pending-YYYY-MM-DD.md`.
- Focus: every build has a goal row and a go-window count, each a number, named by alias.
- `critic` passed the decision list and every proposal.
