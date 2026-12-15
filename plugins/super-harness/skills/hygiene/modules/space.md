# Module: space

The steps of the 2026-12-13 mini sweep (2.5G to 64G free), in the order that pays most.

## 1. Measure

```bash
df -h /System/Volumes/Data | tail -1
du -sh ~/* ~/.[!.]* 2>/dev/null | sort -rh | head -20
python3 ${CLAUDE_PLUGIN_ROOT}/skills/hygiene/scripts/space_scan.py     # the rest of this list, read only
```

## 2. Where space hides (check each, biggest first)

| Place | How to check | Safe to act? |
|---|---|---|
| Docker VM disk (`~/.colima/_lima/_disks`) | `du -sh`; compare with `docker system df` | Yes: `colima ssh -- sudo fstrim -av` returns empty blocks. Freed 34G on 12-13. |
| Postgres server log (`<pgdata>/server.log`) | `ls -la`; over 500M | Yes: `: > server.log` (truncate in place, the server keeps writing). Then find who spams it. |
| Scratch databases (`verify_*`, `scratch_*`, `*_probe`) | `psql -U postgres -c "\l+"`, open connections | Yes when no connection and idle 1+ day: `drop database`. |
| Worktrees (`.claude/worktrees/*`) | clean, HEAD on a remote branch, idle 2+ days, no process cwd inside (`lsof -d cwd`), not locked | Yes: `git worktree remove`. The branch stays. |
| Project host sweep | `scripts/ops/host-sweep.sh` (dry run) where a repo has one | Run its dry run, read it, then `--apply` for its own safe list. |
| Package caches | `~/Library/Caches/{CocoaPods,Homebrew,ReactNative,node-gyp,pip}`, `~/.npm` | Yes: they rebuild. `brew cleanup -s`, `npm cache clean --force`, then the folders. |
| Chrome profile copies | `*/OptGuideOnDeviceModel` (4G on-device model) | Yes: Chrome re-downloads it if needed. |
| iOS simulators | `xcrun simctl list devices`; size per device dir | Never-booted devices (about 17M each): yes. Used ones: list, `simctl erase` only on the operator's yes. |
| Database dumps and backups | count, size, date, `SHA256SUMS` passes | List only. Keep the newest that passes its checksums; the operator's yes for the rest. |
| Temp and logs | `/private/tmp/claude-*`, `~/Library/Logs`, `*.log` over 50M | Logs of a stopped process: yes. Anything else: list. |
| Transcripts (`~/.claude/projects`) | size | Never auto. They feed the prompts module. |

## 3. Never touch

A running database's data dir, `.git`, anything in `~/dev/*-data` except listed dumps,
a worktree with uncommitted changes or a commit not on any remote, locked worktrees.

## 4. Fix the cause

For each pile, name the run that made it and why it didn't clean up:
scratch DBs without a `trap ... EXIT`, a sweep that's documented but not scheduled,
a log at `log_min_messages` too chatty, an agent that exits without removing its
worktree. Put the fix on the decision list (or do it, if it's code in reach).

## 5. Report

Before and after free space, freed per line, and what's still the operator's call with sizes.
