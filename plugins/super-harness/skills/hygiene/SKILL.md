---
name: hygiene
description: "The hygiene harness: one audit of everything a busy owner stops updating. Nine modules: space, runs, files, memory, agents, skills, crm, prompts and focus. Use when someone types \"/hygiene\" (optionally with module names), pastes the Book's Hygiene prompt, or says \"clean up\", \"free up space\", \"audit my agents/skills/memory/sessions\", \"crm hygiene\", \"token audit\", \"where are my tokens going\", \"what's stale\", \"we're drifting\" or \"focus audit\"."
---

# Hygiene harness

The play step: `${CLAUDE_PLUGIN_ROOT}/play/uh/hygiene.md` (who runs and checks each module).
First line back, before running: one plain sentence on what this checks.
Argument: module names, or none for all nine in order. Each module is a file in
`modules/` (under 100 lines, read it before running it). Scripts in
`${CLAUDE_PLUGIN_ROOT}/skills/hygiene/scripts/` do the counting; you do the judgment.
Where a module's command says `<plugin>`, put `${CLAUDE_PLUGIN_ROOT}`.

| Module | Finds | File |
|---|---|---|
| space | disk hogs, caches, worktrees, scratch DBs, VM disks, dumps | `modules/space.md` |
| runs | auto runs that never stop, one-shots still loaded, jobs that leave leftovers, builds that shouldn't run | `modules/runs.md` |
| files | clutter in repo roots, off-style docs, dashes, oversize files | `modules/files.md` |
| memory | duplicate, stale or misfiled memories, index drift | `modules/memory.md` |
| agents | roles not mapped, generalists, overlap, writer/checker lines, oversize | `modules/agents.md` |
| skills | over 100 lines, more than one job, unused, dead paths | `modules/skills.md` |
| crm | features nobody uses (cut list), client asks shipped but not reconciled | `modules/crm.md` |
| prompts | sessions with no goal, token burn, loops; prompt and skill fixes | `modules/prompts.md` |
| focus | no locked goal, intake with no check, the operator's queue, unwalked WIP, session sprawl, auto runs that make work, aging PRs | `modules/focus.md` |

## Rules (every module)

1. **Measure before and after.** Every finding carries a number (GB, rows, days,
   tokens, lines). No number, no finding.
2. **Safe list runs without asking** (each module names its own): caches that
   rebuild, scratch DBs with no connection, worktrees clean and on the remote and idle
   2+ days, empty log files of a running server, VM disk trim.
3. **Everything else goes on one numbered decision list**: what, size or count,
   recommendation, why. Backups, data, anything a session may be using, anything that
   touches production, a schedule, or a key: list it, never act on it.
4. **Check the system, not the doc.** A row that says "weekly" is checked against the
   scheduler. A memory naming a file is checked against the file.
5. **Respect the deny list.** `rm -rf` is denied in `~/.claude/settings.json`. Hand
   the operator the one command for a deletion it blocks; never route around it.
6. **No names of customers** in the report, the log or a proposal.
7. **Fix the cause, not only the pile.** A leftover means some run doesn't clean up:
   name the run and fix or list the cleanup (trap on exit, ignore step, schedule).

## Progress (the Hygiene panel reads it)

Before the first module, write `~/.hygiene/progress.json`; rewrite it as
each module starts and ends (`python3 ${CLAUDE_PLUGIN_ROOT}/skills/hygiene/scripts/progress.py`
does it: `start <modules...>`, `begin <module>`, `end <module> --found 4 --fixed "3.4G" --open 1`,
`done`). Shape: `{"status": "idle"|"running"|"done", "started": ISO, "updated": ISO,
"modules": [{"module", "checks", "status": "queued"|"running"|"done", "found", "fixed",
"open"}], "decisions": ["1. ..."]}`; every module field is a string, `started` is the run's id
(the panel waits for a new one after a press). `done` also takes `--decisions <file>`: one
line per decision.

## Output

1. A table: module, found, freed or fixed, still open.
2. The decision list (numbered, grouped by module).
3. Proposed edits to skills, agents or prompts as diffs, applied on the operator's yes.
4. A finding that changes the play itself (a step file, an agent or a skill in this
   plugin): call the `sh-propose` skill, one proposal each. On the hub it becomes a PR
   at the next `sh-sync`; never edit the installed plugin's files.
5. Append the run to `~/.hygiene/YYYY-MM-DD.md` (this machine's log, never
   inside the plugin): before/after numbers, auto-fixed, decided, deferred. The next run
   reads the newest log first and re-checks what was deferred.

## Headless (scheduled) runs

Safe list only, then write the decision list to `~/.hygiene/pending-YYYY-MM-DD.md`
and raise it next session. Alert (texting rule) only when disk is under 30G free or a
one-shot job that writes to production is still loaded.

## Where it runs
The hygiene harness (HH). Modules: space, runs (auto runs and leftovers), files, memory, agents, skills, crm (unused features, client asks not reconciled with the CRM), prompts (sessions with no clear goal, token burn, prompt and skill fixes), and focus (no locked goal, asks built without a check, the operator's queue, WIP lists nobody walks, session sprawl, auto runs that make work, aging PRs).
