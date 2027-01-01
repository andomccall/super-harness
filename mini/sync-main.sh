#!/bin/bash
# sync-main.sh: keep every checkout on this machine current with origin's default branch.
# Work gets pushed from other machines (a client's mini, sm-mini, the laptop), so a checkout
# here falls behind. Every 15 minutes (launchd `mini.syncmain`) this fetches each git repo
# under the roots and fast-forwards the default branch, only when that can't lose work:
#   - on the default branch, tree clean, local not ahead: git merge --ff-only
#   - on another branch: the default branch ref moves without a checkout, ff-only
#   - dirty, diverged, or checked out in another worktree: fetched, not moved, logged
# Never rebases, resets, stashes, pushes or touches a non-default branch. Skips and logs a repo
# that fails (auth, network) and moves on. Sends no alerts: the status file is the report.
#
#   bash sync-main.sh            run once
#   bash sync-main.sh install    install and start the launchd job (every 15 min and at login)
#   bash sync-main.sh status     print the last run's table
# Roots: SYNC_ROOTS (space separated), default "$HOME/dev $HOME/code".
set -u
STATE="$HOME/mini-health/sync-main"
STATUS="$STATE/status.tsv"
LOG="$STATE/sync-main.log"
ROOTS="${SYNC_ROOTS:-$HOME/dev $HOME/code}"
export GIT_TERMINAL_PROMPT=0 GIT_SSH_COMMAND="ssh -o BatchMode=yes -o ConnectTimeout=10"
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
mkdir -p "$STATE"
# HTTPS remotes: borrow the gh login for this run only (no git config change)
GITC=(); command -v gh >/dev/null && gh auth status >/dev/null 2>&1 && GITC=(-c "credential.helper=" -c "credential.helper=!gh auth git-credential")

if [ "${1:-}" = "status" ]; then column -t -s $'\t' "$STATUS" 2>/dev/null || echo "no run yet"; exit 0; fi

if [ "${1:-}" = "install" ]; then
  dest="$HOME/mini-health/sync-main.sh"; cp "$0" "$dest"; chmod +x "$dest"
  plist="$HOME/Library/LaunchAgents/mini.syncmain.plist"
  cat > "$plist" <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>mini.syncmain</string>
<key>ProgramArguments</key><array><string>/bin/bash</string><string>$dest</string></array>
<key>StartInterval</key><integer>900</integer><key>RunAtLoad</key><true/>
<key>StandardOutPath</key><string>$STATE/launchd.out</string>
<key>StandardErrorPath</key><string>$STATE/launchd.err</string>
</dict></plist>
PL
  launchctl bootout "gui/$(id -u)" "$plist" >/dev/null 2>&1
  launchctl bootstrap "gui/$(id -u)" "$plist" && echo "installed: mini.syncmain runs every 15 min; status: bash $dest status"
  exit 0
fi

# one run at a time
exec 9>"$STATE/lock"; if command -v flock >/dev/null; then flock -n 9 || exit 0; fi
if [ -f "$STATE/pid" ] && kill -0 "$(cat "$STATE/pid")" 2>/dev/null; then exit 0; fi
echo $$ > "$STATE/pid"; trap 'rm -f "$STATE/pid"' EXIT

now=$(date '+%Y-%m-%d %H:%M')
tmp="$STATUS.tmp"; printf 'repo\tbranch\tbehind\tresult\n' > "$tmp"
moved=0; current=0; held=0; failed=0

repos=$(for r in $ROOTS; do [ -d "$r" ] && find "$r" -mindepth 1 -maxdepth 2 -name .git -not -path '*/node_modules/*' -not -path '*/.claude/worktrees/*' 2>/dev/null; done | sed 's#/\.git$##' | sort -u)

while IFS= read -r repo; do
  [ -z "$repo" ] && continue
  name="${repo#$HOME/}"
  cd "$repo" 2>/dev/null || continue
  git remote get-url origin >/dev/null 2>&1 || { printf '%s\t-\t-\tno origin\n' "$name" >> "$tmp"; continue; }
  if ! out=$(git "${GITC[@]}" fetch --prune --quiet origin 2>&1); then
    failed=$((failed+1)); printf '%s\t-\t-\tfetch failed: %s\n' "$name" "$(echo "$out" | tail -1 | cut -c1-80)" >> "$tmp"; continue
  fi
  def=$(git symbolic-ref --quiet --short refs/remotes/origin/HEAD 2>/dev/null); def="${def#origin/}"
  if [ -z "$def" ]; then git show-ref --quiet refs/remotes/origin/main && def=main || def=master; fi
  git show-ref --quiet "refs/remotes/origin/$def" || { printf '%s\t-\t-\tno origin/%s\n' "$name" "$def" >> "$tmp"; continue; }
  cur=$(git symbolic-ref --quiet --short HEAD 2>/dev/null || echo "(detached)")
  if ! git show-ref --quiet "refs/heads/$def"; then printf '%s\t%s\t-\tno local %s\n' "$name" "$cur" "$def" >> "$tmp"; continue; fi
  behind=$(git rev-list --count "$def..origin/$def" 2>/dev/null || echo 0)
  ahead=$(git rev-list --count "origin/$def..$def" 2>/dev/null || echo 0)
  if [ "$behind" = 0 ]; then current=$((current+1)); r="current"; [ "$ahead" != 0 ] && r="current, $ahead ahead (not pushed)"
  elif [ "$ahead" != 0 ]; then held=$((held+1)); r="held: $def has $ahead unpushed commits, diverged"
  elif [ "$cur" = "$def" ]; then
    if [ -n "$(git status --porcelain --untracked-files=no)" ]; then held=$((held+1)); r="held: uncommitted changes on $def"
    elif git merge --ff-only --quiet "origin/$def" >/dev/null 2>&1; then moved=$((moved+1)); r="fast-forwarded $behind"
    else held=$((held+1)); r="held: ff refused (untracked file in the way?)"; fi
  else
    if git fetch --quiet . "origin/$def:$def" >/dev/null 2>&1; then moved=$((moved+1)); r="$def fast-forwarded $behind (on $cur, not touched)"
    else held=$((held+1)); r="held: $def checked out in another worktree"; fi
  fi
  printf '%s\t%s\t%s\t%s\n' "$name" "$cur" "$behind" "$r" >> "$tmp"
done <<< "$repos"

mv "$tmp" "$STATUS"
echo "$now moved=$moved current=$current held=$held failed=$failed" >> "$LOG"
tail -n 2000 "$LOG" > "$LOG.tmp" && mv "$LOG.tmp" "$LOG"
echo "$now moved=$moved current=$current held=$held failed=$failed"
