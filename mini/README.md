# Client mini kit

Scripts for [play/uh/client-mini.md](../plugins/super-harness/play/uh/client-mini.md): a Mac mini the client owns,
set up from the operator's current Claude Code setup, every login the client's.

| File | Runs on | Does |
|---|---|---|
| `snapshot.sh` | the operator's laptop | freezes `~/.claude` (CLAUDE.md, rules, agents, skills, hooks, settings, plugin list) into `~/.mini-kit/snapshot`; stops on anything shaped like a secret; lists files that name a client |
| `connect.sh` | the operator's laptop | `key` makes the access key and prints the client's one paste line; `host` adds the ssh alias; `push` copies kit, snapshot and `client.env` and runs bootstrap; `check` runs the check over ssh; `screen` opens Screen Sharing as the mini's login |
| `bootstrap.sh` | the mini | phases `admin tools shell quiet ssh repo claude heartbeat loop xcode check`; each skips what's done; prints the admin block and the client's sign-ins instead of doing them |
| `loop/` | the mini | the build loop: `start.sh` and `run.sh` (to `~/ops/build-loop`, started at login by `mini.buildloop`), `LOOP.md` (the queue rules, into the repo's `.claude/build-queue/` when it has none), `tmux.conf` |
| `sync-main.sh` | every machine (laptop, sm-mini, each client mini) | every 15 min and at login (launchd `mini.syncmain`): fetches each repo under `~/dev` and `~/code` and fast-forwards its default branch when nothing can be lost (clean, not ahead); on another branch only the default branch ref moves. Dirty or diverged repos are fetched and left alone. No alerts: `bash ~/mini-health/sync-main.sh status` shows the last run. Install: `bash sync-main.sh install` |
| `check.sh` | the mini | one PASS, FAIL or INFO row per item; exits with the FAIL count |
| `Brewfile` | the mini | git, gh, node, pnpm, supabase, direnv, jq, tmux, psql, ffmpeg, mas, xcodes, docker and colima (the engine for `supabase start`, no Docker Desktop; starts at login) (Chrome and Claude install only when missing) |

The order, end to end:

```bash
bash snapshot.sh
```

```bash
bash connect.sh key acme-mini
```

Sharing goes on at the mini first: Screen Sharing and File Sharing for All users, Remote Login for
the one login (client-mini.md mini1a). The client pastes the printed line at the mini. Then:

```bash
bash connect.sh host acme-mini 100.x.y.z acme
```

```bash
bash connect.sh push acme-mini ~/clients/acme/client.env
```

`client.env` holds no secrets:

```bash
CLIENT_SLUG=acme
GIT_NAME="Jane Doe"
GIT_EMAIL=jane@acme.com
GH_USER=acme-jane
REPO=acme/app
REPO_DIR="$HOME/dev/app"
IOS=1
MINI_NAME=                # optional: the one name for the mini (default <login>-mini)
LOOP=1                    # the build loop in tmux session `build` (0: none)
OPERATOR_PHONE=           # optional: the loop texts it on a crash or a gate
```

Run `push` again after the admin block and after the client's sign-ins. `check` at the end.

One name per mini: the login is `<slug>`, and the computer name, local host name, host name,
Tailscale machine name and ssh alias are all `<slug>-mini` (or `MINI_NAME`). mini1a renames
the machine, and the admin block catches a miss; `check.sh` fails `one name` and `tailscale name` until they match.

The operator's own mini uses the same kit and the same commands, with the operator's own
identity in `client.env` and the operator's own tailnet (client-mini.md § The operator's own
mini). Start a session on any mini from Claude Duet: the laptop icon at the bottom right, scroll to the
bottom, click the machine, new session. For ssh, check `tailscale status`, then `ssh <alias> 'scutil --get LocalHostName'` (client-mini.md § Reaching a
mini from the laptop).

A rule only one mini should carry (it names that client, say) goes on the mini as
`~/.claude/rules/<name>.mini.md`. The snapshot never holds it, and `bootstrap.sh claude`
imports it again after replacing `CLAUDE.md`, so a later `push` keeps it. Don't hand-edit a
mini's `CLAUDE.md`: the next push overwrites it.

A build mini runs quiet: `quiet` turns the screen saver off, and the check fails on an aerial or
default wallpaper, so the login and lock screen show a still picture instead of video. Picking
the picture is a click in System Settings > Wallpaper (macOS has no supported command for it).

The build loop works `.claude/build-queue/` in the repo: `statemint pull` and other sessions drop
handoffs in `todo/`, the worker takes the oldest, builds it, merges as the repo owner and verifies.
A loop already set up on a mini (`~/ops/build-loop/run.sh` exists) is never replaced.
