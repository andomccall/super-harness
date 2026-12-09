#!/bin/bash
# snapshot.sh: freeze the operator's current Claude Code setup into a package every client mini
# installs. Run on the operator's laptop whenever the setup changes; bootstrap.sh applies it.
#
#   bash snapshot.sh [OUT]        default OUT: ~/.mini-kit/snapshot (private; never commit it)
#   NAMES_FILE=~/.mini-kit/client-names.txt bash snapshot.sh
#       one client name per line: lists every snapshot file that names one, so a client's mini
#       never carries another client's name unless you choose it
#
# Never takes a *.local.md file (the operator's machine map, prices, anything laptop-only).
# Takes: ~/.claude CLAUDE.md, rules, agents, skills, hooks the settings use, settings.json (home
# path made portable), the plugin list, extra global git settings. Leaves: sessions, memory,
# history, credentials, anything per machine. Stops if it finds anything shaped like a secret.
set -eu
OUT="${1:-$HOME/.mini-kit/snapshot}"; C="$OUT/claude"; NAMES_FILE="${NAMES_FILE:-$HOME/.mini-kit/client-names.txt}"
rm -rf "$OUT"; mkdir -p "$C"
grep -v '^@.*\.local\.md$' ~/.claude/CLAUDE.md > "$C/CLAUDE.md"   # laptop-only imports stay home
for d in rules agents skills hooks; do
  [ -d ~/.claude/$d ] && rsync -a --exclude '*.local.md' --exclude '*.mini-*' --exclude '*.pre-kit-*' --exclude synced --exclude '.DS_Store' --exclude '__pycache__' ~/.claude/$d "$C/"
done
python3 - "$C/settings.json" "$OUT/plugins.txt" <<'PY'
import json, os, sys
s = json.load(open(os.path.expanduser("~/.claude/settings.json")))
home = os.path.expanduser("~")
keep = {k: s[k] for k in ("permissions", "hooks", "enabledPlugins", "extraKnownMarketplaces", "theme", "agentPushNotifEnabled") if k in s}
open(sys.argv[1], "w").write(json.dumps(keep, indent=2).replace(home, "__HOME__"))
with open(sys.argv[2], "w") as f:
    for name, m in s.get("extraKnownMarketplaces", {}).items():
        src = m.get("source", {})
        ref = src.get("repo") or src.get("url") or src.get("path")
        if ref and not str(ref).startswith(home): f.write(f"marketplace {ref}\n")
    for p, on in s.get("enabledPlugins", {}).items():
        if on: f.write(f"plugin {p}\n")
PY
# The super-harness plugin's own skills and agents, and the archived v1 harness skills, never go as
# copies: a copy in ~/.claude beats the plugin, and its paths point at this laptop. The mini
# installs the plugin instead (plugins.txt).
PR=$(python3 -c 'import json,os; j=json.load(open(os.path.expanduser("~/.claude/plugins/installed_plugins.json"))); print((j.get("plugins",j))["super-harness@super-harness"][0]["installPath"])' 2>/dev/null || true)
LEFT=""
for s in mh1 mh2 mh3 mh4 shgo $( [ -n "$PR" ] && ls "$PR/skills" ); do [ -e "$C/skills/$s" ] && rm -rf "$C/skills/$s" && LEFT="$LEFT $s"; done
for a in $( [ -n "$PR" ] && ls "$PR/agents" ); do [ -e "$C/agents/$a" ] && rm -f "$C/agents/$a" && LEFT="$LEFT ${a%.md}"; done
[ -n "$LEFT" ] && echo "left out (the plugin's own, or the v1 harness):$LEFT"
[ -z "$PR" ] && echo "WARN: the super-harness plugin isn't installed here, so its skills and agents weren't filtered out"
git config --global --list 2>/dev/null | grep -vE '^(user\.|credential|gpg|url\.|http\.|include)' | grep -E '^(core|pull|push|init|merge|rebase|fetch|diff)\.' > "$OUT/gitconfig-extra" || true

# a secret anywhere stops the snapshot
if grep -rIlE '(sk-ant-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sbp_[a-f0-9]{30,}|eyJhbGciOi[A-Za-z0-9_.-]{40,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|AKIA[0-9A-Z]{16})' "$OUT"; then
  echo "STOP: the files above hold something shaped like a secret. Remove it from ~/.claude and run again."; rm -rf "$OUT"; exit 1; fi
# home paths left in text files (hooks, skills) won't resolve on the mini
H=$(grep -rIl "$HOME" "$C" 2>/dev/null | grep -v settings.json || true)
[ -n "$H" ] && { echo "WARN: these name $HOME and won't resolve on the mini:"; echo "$H" | sed 's/^/  /'; }
if [ -f "$NAMES_FILE" ]; then
  echo "Client names in the snapshot (decide per client whether each may go):"
  while read -r n; do [ -z "$n" ] && continue; f=$(grep -rIilw -- "$n" "$OUT" | sed "s#$OUT/##" | tr '\n' ' '); [ -n "$f" ] && echo "  $n: $f"; done < "$NAMES_FILE"
fi
date -u +%FT%TZ > "$OUT/taken-at"
echo "snapshot: $OUT ($(find "$OUT" -type f | wc -l | tr -d ' ') files, $(du -sh "$OUT" | cut -f1)) at $(cat "$OUT/taken-at")"
