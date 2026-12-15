# Module: focus (goals, intake, the operator's queue)

Finds where work loses its aim: builds with no locked goal, asks that turn into builds
without a check, a queue of approvals piling on the operator, WIP lists nobody walks, and
sessions that multiply. Each finished task should close more than it opens; this module
measures whether it does.

## 1. Measure (read only)

```bash
python3 ${CLAUDE_PLUGIN_ROOT}/skills/hygiene/scripts/focus_scan.py --operator <operator's first name>
```

Then, with the session tools (`list_sessions` with archived, `list_scheduled_tasks`):
open sessions, idle days per session, scheduled tasks and how many sessions each made in
7 days, sessions per client call in 7 days (titles and first prompts that name a call).

## 2. The seven categories that lose focus

| Category | Signal (with its number) | Guidance |
|---|---|---|
| 1. No locked goal | `goal` reads NO; or the goal has no date | One to three goals in a "Locked goals" block at the top of STATUS.md, each with a finish line and its next action |
| 2. Intake without a check | Over 2 build sessions from one client's calls in 7 days; a call's asks built before any goal check | Asks from a call land as rows: Active only if they move a locked goal, else Parked. One build-loop session per client takes them in order |
| 3. The operator's queue | Rows on the operator over half of Active; gated PRs ("needs go") over 2 days old | One daily go window: every migration, answer and login in one list, approved at one sitting |
| 4. WIP lists nobody walks | Over 1 WIP table per STATUS (scattered under dated sections); Active over 15; rows older than 14 days; a row that a rule makes impossible (a retired tool) | One list at the top, Active (cap 15) and Parked; over the cap, nothing new starts; fix or close impossible rows |
| 5. Session sprawl | Open sessions over 20; idle over 5 days; two sessions on one focus; side chats left open; a session nested under one on another machine or owner; titles off the `<Area> · <focus>` rule | Archive merged and idle; one session per focus; rename |
| 6. Auto runs that make work | A scheduled prompt that says to build anything unblocked; a run that opens a session even when nothing changed | Scheduled runs move Active rows only, park the rest, and end with "No change" when nothing cleared |
| 7. Aging open PRs | PRs over 7 days old; PRs waiting on a go | Each gets a row in the go queue or is closed with the reason |

## 3. Safe list (no ask)

- Rename a session title to the `<Area> · <focus>` rule when the focus is plain from its
  title and last report.
- Archive a session whose PR merged, that is idle 2+ days, has no open PR and no unsaved work
  (archiving can be undone).

Everything else goes on the decision list: locked goals and their dates, what moves to
Parked, a scheduled task's prompt, closing a PR, any STATUS edit.

## 4. Output

1. The scan table, plus: open sessions, idle over 5 days, duplicates, sessions per call.
2. One row per category above with its number this run and last run (from the newest log).
3. A focus board: per build, the locked goal, its next action, who, and the day's go window
   (every item waiting on the operator, one line each).
4. Decisions, numbered. A finding that needs a play change goes to `sh-propose`.
