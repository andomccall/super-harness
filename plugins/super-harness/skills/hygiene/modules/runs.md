# Module: runs

Auto runs (scheduled, looping or one-shot) and the runs that don't delete their
leftovers. A loop nobody watches is lost time that looks like work.

## 1. Inventory every scheduler

```bash
launchctl list | grep -v com.apple          # loaded jobs, last exit code in column 2
ls ~/Library/LaunchAgents
crontab -l
tmux ls
```

Plus the connectors switched on (`claude mcp list`), the claude.ai scheduled tasks (`list_scheduled_tasks`), cloud scheduled tasks
(`/schedule` list), and any repo's `vercel.json` crons.

For each launchd job read the plist: `ProgramArguments`, `RunAtLoad`, `KeepAlive`,
`StartCalendarInterval`, log paths. `scripts/runs_scan.py` prints this table.

## 2. Flag

| Pattern | Why it's bad | Action |
|---|---|---|
| A one-shot (name or comment says once, a date in the name) still loaded with `RunAtLoad` | Reruns on every login or reboot | Top of the report. If it writes to production, alert. Unload is the operator's yes. |
| Non-zero last exit, repeating | Spinning on the same failure | Read its log tail, name the cause. |
| Log not written in 45+ minutes while the job runs | Stalled | Stall alarm missing: list it. |
| Log over 100M | No rotation | Truncate a stopped job's log; add rotation. |
| Documented as scheduled (runbook, CLAUDE.md, STATUS) but not in any scheduler | The cleanup never runs | Decision list: schedule it, or fix the doc. |
| Scheduled but not documented | Nobody knows it exists | Add a line to the project's runbook. |
| A scheduled job or connector that serves no Super Harness step or named business task | It runs, costs or holds access for nothing | Decision list: name the step, or retire it. |

## 3. Leftovers per run

For each run that makes temporary things, check it removes them:

- Scratch DBs: the script has `trap ... EXIT` that drops them; the agent stop hook lists leftovers.
- Worktrees: agent worktrees are removed when the PR merges.
- Temp files and screenshots: written to a scratchpad or temp dir, not the repo root.
- Build queue: `todo/`, `doing/`, `blocked/` files older than 7 days get a line each.

Count what each left behind on this run and name the run that left it.

## 4. Builds that shouldn't run

Each Vercel project on a repo needs an ignored build step. For each `vercel.json`
(root and `apps/*`), check `ignoreCommand` exists and replay it over the last 30 days
of `main` commits: how many builds it skips. A project with no ignore step that builds
on every push of another app is a finding with the replay count.
(2026-12-13, on one client build: half of Vercel spend was preview build minutes, from
two apps with no ignore step.) The default script is in `play/efficiency.md` ef5.

## 5. Report

Table: job, scheduler, last run, last exit, leftover count, finding. One-shots and
production writers first.
