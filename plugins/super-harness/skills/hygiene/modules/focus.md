# Module: focus (goals, intake, the operator's queue)

Finds where work loses its aim: builds with no locked goal, asks that turn into builds
without a check, approvals piling on the operator, WIP lists nobody walks, and sessions
that multiply. Each finished task should close more than it opens; this module measures
whether it does. Builds are named by alias in the board, the log and every decision; the
repo name never leaves the session. Prompts covers sessions with no goal; this module covers
builds with no goal.

## The STATUS shape it reads

`## Locked goals` (one to three goals, each with a date and its next action), then
`## WIP list`, with `### Active` (cap 15) and `### Parked` tables, header exactly
`| Item | Who | Unblocks | Added |`. A build in another shape is a Category 4 finding.

## 1. Measure (read only)

```bash
python3 ${CLAUDE_PLUGIN_ROOT}/skills/hygiene/scripts/focus_scan.py --operator <first name> --alias <repo>=<alias> ...
```

Then with the session tools: open sessions and idle days (`list_sessions`), and
`search_session_transcripts` for the call and repeat counts below. The scheduler inventory
comes from the runs module; this module reads the prompts.

## 2. Categories (each a number, scored against the last log)

| Category | Signal | Guidance |
|---|---|---|
| 1. No locked goal | scan: `goal` NO or NO STATUS; `goal dated` no | One to three goals at the top of STATUS.md, each dated, each with its next action |
| 2. Intake without a check | sessions in 7 days whose title or first prompt names a call, and how many of them never read STATUS.md | Asks from a call land as rows: Active only if they move a locked goal, else Parked. One build-loop session per build takes them in order |
| 3. The operator's queue | scan: `operator/active` over half; `gated >2d` | One daily go window, ordered money, then migrations and gates, then answers and logins; each line: item, the one command or link, what it unblocks |
| 4. WIP lists nobody walks | scan: `wip tables` over 1, `active` over 15, `stale`; items named 2+ times in transcripts and in no WIP table; rows a rule makes impossible | One list at the top, Active and Parked; over the cap nothing new starts; the said-twice rule puts repeats on the list |
| 5. Session sprawl | open sessions over 20; idle over 5 days; two sessions on one focus; titles off `<Area> · <focus>` | Archive merged and idle; one session per focus; rename |
| 6. Auto runs that make work | per scheduled prompt (runs module's inventory): says to start unasked work, or sessions it opened in 7 days with no commit and no row change | Scheduled runs move Active rows only, park the rest, end with "No change" when nothing cleared |
| 7. Aging open PRs | scan: `PRs >7d` | Each goes into the go window or is closed with the reason |

## 3. Safe list (no ask)

- Rename a session title to `<Area> · <focus>` when the focus is plain from its title and
  last report.
- Archive a session whose PR merged, idle 5+ days, its worktree clean and its branch on the
  remote (Rule 2's worktree test); never this session, never one a scheduled task opened in
  the last 24 hours. Archiving can be undone.

Headless runs rename only; archives go to `pending-*.md`. Everything else is a decision:
goals and their dates, what moves to Parked, a scheduled prompt, closing a PR, any STATUS edit.

## 4. Output

1. The scan table, plus open sessions, idle over 5 days, duplicates, call sessions.
2. One row per category: this run's number and the last log's.
3. A focus board: per build (alias), the locked goal, its next action, who; then the go
   window in the order of category 3.
4. At most 7 decisions, numbered; the rest deferred to the log. A play change goes to
   `sh-propose`.
