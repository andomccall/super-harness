# Client mini kit

Scripts for [play/uh/client-mini.md](../play/uh/client-mini.md): a Mac mini the client owns,
set up from the operator's current Claude Code setup, every login the client's.

| File | Runs on | Does |
|---|---|---|
| `snapshot.sh` | the operator's laptop | freezes `~/.claude` (CLAUDE.md, rules, agents, skills, hooks, settings, plugin list) into `~/.mini-kit/snapshot`; stops on anything shaped like a secret; lists files that name a client |
| `connect.sh` | the operator's laptop | `key` makes the access key and prints the client's one paste line; `host` adds the ssh alias; `push` copies kit, snapshot and `client.env` and runs bootstrap; `check` runs the check over ssh |
| `bootstrap.sh` | the mini | phases `admin tools shell ssh repo claude heartbeat xcode check`; each skips what's done; prints the admin block and the client's sign-ins instead of doing them |
| `check.sh` | the mini | one PASS, FAIL or INFO row per item; exits with the FAIL count |
| `Brewfile` | the mini | git, gh, node, pnpm, supabase, direnv, jq, psql, ffmpeg, mas, xcodes, docker and colima (the engine for `supabase start`, no Docker Desktop; starts at login) (Chrome and Claude install only when missing) |

The order, end to end:

```bash
bash snapshot.sh
```

```bash
bash connect.sh key acme-mini
```

The client pastes the printed line at the mini. Then:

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
```

Run `push` again after the admin block and after the client's sign-ins. `check` at the end.

A rule only one mini should carry (it names that client, say) goes on the mini as
`~/.claude/rules/<name>.mini.md`. The snapshot never holds it, and `bootstrap.sh claude`
imports it again after replacing `CLAUDE.md`, so a later `push` keeps it. Don't hand-edit a
mini's `CLAUDE.md`: the next push overwrites it.
