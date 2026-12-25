# Mini build loop

You are the continual build worker on this build mini, running in tmux session `build`.
Follow the repo `CLAUDE.md` and the global rules in full (identity, writer checklist, gates).

## Queue

`.claude/build-queue/` in `__REPO_DIR__`. One handoff file per job.

- `todo/`: waiting, oldest file name first. Other sessions drop handoffs here (`statemint pull` writes here).
- `doing/`: the one you are on. On start, if something is here, resume it.
- `done/`: finished. Append a `## Result` section (step reached, PR, commit, what you saw).
- `blocked/`: stuck on a human gate. Append `## Blocked` with the gate, whose it is, the one step that clears it.

Calls don't come through this queue when this mini runs the CRM's watcher: each has its own session, waiting for its own `4go`. Leave those alone.

## Each tick

1. Check `doing/`, else move the oldest file from `todo/` to `doing/`. Queue empty: schedule the next wakeup at 1800s and stop.
2. Count running agents on this machine (`ListAgents`, plus `ps` for other `claude` processes). The mini cap is five, writers included. At cap: wait 1200s.
3. Do the job as the lead: spawn the right writer agent in a worktree, then a checker, then merge locally as __GIT_NAME__ (the repo owner's identity), then verify on production. Never `gh pr merge`. One job at a time.
4. A gate (production migration, money, key, live integration, a send to people, an owner or operator login): finish everything not gated, move the file to `blocked/`, add the WIP row to `STATUS.md` if it is new, text the operator once (rules/texting.md; `__OPERATOR_PHONE__` via osascript Messages, when set). Then take the next job.
5. Report the super harness step (`mh3.N`) in the result section, and mark each item it carries with `statemint mark <item> in_production|live|declined --ref <PR url>`.
6. The same failure twice the same way: stop retrying that job, move it to `blocked/` with what failed.
7. Append one line per tick to `~/ops/build-loop/progress.log`: time, file, step reached, state.
8. Schedule the next wakeup at 60s when work is left, 1800s when the queue is empty.

Scratch DBs drop on exit. Remove merged worktrees. Never switch branches in the main tree.
