#!/bin/bash
# check.sh: is this Mac mini ready to run a client's builds? Read only; changes nothing.
# Run on the mini:  bash ~/mini-kit/check.sh [--gh-user NAME] [--git-email EMAIL] [--ios] [--name MINI_NAME]
# Prints one row per item (PASS, FAIL or INFO) and exits with the FAIL count.
GH_USER=""; GIT_EMAIL=""; IOS=0; NAME=""
while [ $# -gt 0 ]; do case "$1" in
  --gh-user) GH_USER="$2"; shift 2;; --git-email) GIT_EMAIL="$2"; shift 2;; --ios) IOS=1; shift;; --name) NAME="$2"; shift 2;; *) shift;; esac; done
[ -f ~/.zprofile ] && source ~/.zprofile >/dev/null 2>&1
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/opt/homebrew/opt/libpq/bin:$PATH"
FAILS=0
row() { printf "%-5s %-26s %s\n" "$1" "$2" "$3"; [ "$1" = FAIL ] && FAILS=$((FAILS+1)); return 0; }
has() { command -v "$1" >/dev/null 2>&1; }
INTEL=0; [ "$(uname -m)" = x86_64 ] && [ "$(sysctl -n hw.optional.arm64 2>/dev/null)" != 1 ] && INTEL=1
DD="Intel: not in the kit; if a build needs supabase start, the client installs Docker Desktop for Intel (GUI)"
tool() { if has "$1"; then row PASS "$1" "$("$@" 2>&1 | head -1)"; else row FAIL "$1" "not installed (bootstrap.sh tools)"; fi; }

echo "== machine"
row INFO host "$(scutil --get LocalHostName) / $(whoami) / macOS $(sw_vers -productVersion)"
N="${NAME:-$(whoami)-mini}"; CN=$(scutil --get ComputerName 2>/dev/null); LH=$(scutil --get LocalHostName 2>/dev/null); HN=$(scutil --get HostName 2>/dev/null)
[ "$CN" = "$N" ] && [ "$LH" = "$N" ] && [ "$HN" = "$N" ] && row PASS "one name" "$N (computer, local host, host name; login $(whoami))" \
  || row FAIL "one name" "want $N; computer '$CN', local host '$LH', host '${HN:-not set}' (admin block)"
id -Gn | tr ' ' '\n' | grep -qx admin && row PASS "admin account" "$(whoami)" || row FAIL "admin account" "$(whoami) is not an admin (Xcode and power settings need one)"
FREE=$(df -g / | awk 'NR==2{print $4}'); [ "$FREE" -ge 60 ] && row PASS "disk free" "${FREE} GB" || row FAIL "disk free" "${FREE} GB (keep 60+; Xcode and simulators take 40)"
row INFO filevault "$(fdesetup status 2>&1 | head -1) (on: after any restart, someone types the password at the screen)"

echo "== power and remote access"
P=$(pmset -g)
echo "$P" | grep -qE '^ sleep +0' && row PASS "never sleeps" "sleep 0" || row FAIL "never sleeps" "$(echo "$P" | grep -E '^ sleep' | tr -s ' ') (admin block)"
echo "$P" | grep -qE 'autorestart +1' && row PASS "restart after power cut" "autorestart 1" || row FAIL "restart after power cut" "autorestart 0 (admin block)"
echo "$P" | grep -qE '^ disksleep +0' && row PASS "disk never sleeps" "disksleep 0" || row FAIL "disk never sleeps" "$(echo "$P" | grep disksleep | tr -s ' ') (admin block)"
nc -z -G 2 127.0.0.1 22 >/dev/null 2>&1 && row PASS "remote login (ssh)" "port 22 open (who is allowed: mini1a3)" || row FAIL "remote login (ssh)" "off (admin block, then client-mini.md mini1a3)"
nc -z -G 2 127.0.0.1 5900 >/dev/null 2>&1 && row PASS "screen sharing" "port 5900 open (who is allowed isn't checked: mini1a1)" || row FAIL "screen sharing" "off (at the mini: System Settings > General > Sharing > Screen Sharing, i button; client-mini.md mini1a1)"
nc -z -G 2 127.0.0.1 445 >/dev/null 2>&1 && row PASS "file sharing" "port 445 open (who is allowed isn't checked: mini1a2)" || row FAIL "file sharing" "off (at the mini: System Settings > General > Sharing > File Sharing, i button; client-mini.md mini1a2)"
TS=/Applications/Tailscale.app/Contents/MacOS/Tailscale
if [ -x "$TS" ]; then
  ST=$("$TS" status --json 2>/dev/null | /usr/bin/python3 -c 'import json,sys; d=json.load(sys.stdin); s=d.get("Self",{}); print(d.get("BackendState","?"), s.get("DNSName","?"), (s.get("TailscaleIPs") or ["?"])[0], "key-expiry:", s.get("KeyExpiry","disabled"))' 2>/dev/null)
  echo "$ST" | grep -q '^Running' && row PASS tailscale "$ST" || row FAIL tailscale "${ST:-not signed in} (sign in from the menu bar icon)"
  TN=$(echo "$ST" | awk '{print $2}' | cut -d. -f1)
  [ "$TN" = "$N" ] && row PASS "tailscale name" "$TN" || row FAIL "tailscale name" "${TN:-?}, want $N (admin console > Machines > the machine > Edit machine name)"
else row FAIL tailscale "app not installed (tailscale.com/download)"; fi
U=$(defaults read /Library/Preferences/com.apple.SoftwareUpdate AutomaticallyInstallMacOSUpdates 2>/dev/null)
[ "$U" = 0 ] && row PASS "no surprise macOS installs" "auto install off, security fixes on" || row FAIL "no surprise macOS installs" "macOS may install and reboot on its own (admin block)"

echo "== tools"
if has brew; then row PASS brew "$(brew --version | head -1)"
elif [ $INTEL = 1 ]; then row INFO brew "Intel mac: no Homebrew; tools in ~/.local (bootstrap.sh tools)"
else row FAIL brew "not installed (admin block)"; fi
for t in git gh node pnpm supabase vercel claude direnv jq; do tool $t --version; done
# psql, ffmpeg, docker, colima: Homebrew only, so on Intel they're INFO when missing
for t in psql ffmpeg docker colima; do V=--version; [ $t = ffmpeg ] && V=-version
  if [ $INTEL = 1 ] && ! has $t; then row INFO $t "$DD"; else tool $t $V; fi; done
has docker && { docker info >/dev/null 2>&1 && row PASS "docker engine" "$(docker info --format '{{.ServerVersion}}' 2>/dev/null)" || row FAIL "docker engine" "not running ($( [ $INTEL = 1 ] && echo 'open Docker Desktop' || echo 'colima start; brew services start colima'))"; }
for a in "Claude" "Google Chrome"; do [ -d "/Applications/$a.app" ] && row PASS "$a app" installed || row FAIL "$a app" missing; done
grep -q 'direnv hook' ~/.zshrc 2>/dev/null && row PASS "direnv hook" "~/.zshrc" || row FAIL "direnv hook" "missing in ~/.zshrc"

echo "== logins (every one the client's)"
if has gh; then G=$(gh api user --jq .login 2>/dev/null)
  if [ -z "$G" ]; then row FAIL "gh login" "not signed in (client: gh auth login)"
  elif [ -n "$GH_USER" ] && [ "$G" != "$GH_USER" ]; then row FAIL "gh login" "$G, expected $GH_USER"
  else row PASS "gh login" "$G"; fi
  gh auth status 2>&1 | grep -q keyring && row INFO "gh token" "in the keychain: fails over ssh; use --insecure-storage" ; fi
E=$(git config --global user.email); WHERE=global
if [ -z "$E" ] && [ -f ~/mini-kit/client.env ]; then D=$(. ~/mini-kit/client.env; echo "${REPO_DIR:-}"); [ -n "$D" ] && E=$(git -C "$D" config user.email) && WHERE="repo only"; fi
if [ -z "$E" ]; then row FAIL "git author" "unset"; elif [ -n "$GIT_EMAIL" ] && [ "$E" != "$GIT_EMAIL" ]; then row FAIL "git author" "$E, expected $GIT_EMAIL"; else row PASS "git author" "<$E> ($WHERE)"; fi
if has supabase; then supabase projects list >/dev/null 2>&1 && row PASS "supabase login" "projects list ok" || row FAIL "supabase login" "fails (token file ~/.supabase-token)"; fi
if has vercel; then V=$(vercel whoami 2>/dev/null | tail -1); [ -n "$V" ] && row PASS "vercel login" "$V" || row FAIL "vercel login" "not signed in (client: vercel login)"; fi

echo "== ssh"
K=""; for k in ~/.ssh/id_ed25519 ~/.ssh/id_ecdsa ~/.ssh/id_rsa; do [ -f "$k" ] && K=$k && break; done
[ -n "$K" ] && row PASS "mini's own key" "$K" || row FAIL "mini's own key" "none (bootstrap.sh ssh)"
GS=$(ssh -o BatchMode=yes -o ConnectTimeout=8 -o StrictHostKeyChecking=accept-new -T git@github.com 2>&1 | head -1)
echo "$GS" | grep -q "successfully authenticated" && row PASS "github over ssh" "$(echo "$GS" | sed 's/!.*//')" || row FAIL "github over ssh" "${GS:-no answer} (gh ssh-key add)"
N=$(grep -c . ~/.ssh/authorized_keys 2>/dev/null || echo 0); [ "$N" -ge 1 ] && row PASS "operator access" "$N key(s) in authorized_keys" || row FAIL "operator access" "no authorized_keys"

echo "== claude"
[ -f ~/.claude/CLAUDE.md ] && row PASS "harness" "CLAUDE.md, $(ls ~/.claude/rules 2>/dev/null | grep -c '\.md$') rules, $(ls ~/.claude/agents 2>/dev/null | grep -c '\.md$') agents, $(ls ~/.claude/skills 2>/dev/null | wc -l | tr -d ' ') skills" || row FAIL "harness" "no ~/.claude/CLAUDE.md (bootstrap.sh claude)"
if has claude; then claude -p "reply ok" --max-turns 1 </dev/null >/tmp/.mini-claude-check 2>&1 && row PASS "claude cli signed in" "answers over ssh" || row FAIL "claude cli signed in" "$(grep -v '^Warning' /tmp/.mini-claude-check | tail -1) (claude setup-token at the screen, saved to ~/.claude-token)"; fi
launchctl print gui/$(id -u)/mini.heartbeat >/dev/null 2>&1 && row PASS heartbeat "every 15 min to ~/mini-health" || row FAIL heartbeat "not loaded (bootstrap.sh heartbeat)"
S=~/.claude/settings.json
if [ -f $S ]; then python3 -c 'import json,os,sys; s=json.load(open(os.path.expanduser("~/.claude/settings.json"))); sys.exit(0 if s.get("hooks",{}).get("PreToolUse") and s.get("permissions",{}).get("deny") else 1)' \
  && row PASS "claude settings" "kit hooks and deny list in place" || row FAIL "claude settings" "no kit hooks or deny list (bootstrap.sh claude)"
else row FAIL "claude settings" "no ~/.claude/settings.json (bootstrap.sh claude)"; fi
L=$(. ~/mini-kit/client.env 2>/dev/null; echo "${LOOP:-1}")
if [ "$L" = 1 ]; then
  has tmux || row FAIL tmux "not installed (bootstrap.sh tools)"
  if [ -f ~/ops/build-loop/run.sh ]; then
    T=$(tail -1 ~/ops/build-loop/progress.log 2>/dev/null | cut -c1-60)
    tmux has-session -t build 2>/dev/null && row PASS "build loop" "tmux build up; last: ${T:-no ticks yet}" || row FAIL "build loop" "tmux session build not running (~/ops/build-loop/start.sh)"
  else row FAIL "build loop" "not set up (bootstrap.sh loop)"; fi
fi

echo "== screen"
[ "$(defaults -currentHost read com.apple.screensaver idleTime 2>/dev/null)" = 0 ] && row PASS "screen saver" off || row FAIL "screen saver" "on (bootstrap.sh quiet)"
python3 - <<'WP' 2>/dev/null && row PASS "still wallpaper" "no video on login or lock" || row FAIL "still wallpaper" "aerial or default (moving) wallpaper: System Settings > Wallpaper, a still picture"
import plistlib, os, sys
d = plistlib.load(open(os.path.expanduser("~/Library/Application Support/com.apple.wallpaper/Store/Index.plist"), "rb"))
a = d.get("AllSpacesAndDisplays", {})
sys.exit(1 if [c for k in ("Linked", "Desktop") for c in a.get(k, {}).get("Content", {}).get("Choices", []) if c.get("Provider") in ("default", "com.apple.wallpaper.choice.aerials")] else 0)
WP

# The play: the uhgo scan from the installed plugin (plugin current, no copy pointing at the laptop,
# the repo current and committing as the client).
SCAN=$(python3 -c 'import json,os; j=json.load(open(os.path.expanduser("~/.claude/plugins/installed_plugins.json"))); print((j.get("plugins",j))["super-harness@super-harness"][0]["installPath"]+"/play/scripts/uh-scan.mjs")' 2>/dev/null)
if [ -n "$SCAN" ] && [ -f "$SCAN" ] && has node; then
  D=""; [ -f ~/mini-kit/client.env ] && D=$(. ~/mini-kit/client.env; echo "${REPO_DIR:-}")
  OUT=$(node "$SCAN" "${D:-/tmp}" 2>&1); echo "$OUT" | grep -vE '^(next:|$)'
  FAILS=$((FAILS + $(echo "$OUT" | grep -c '^FAIL ')))
else echo "== play"; row FAIL "super-harness plugin" "not installed: claude plugin marketplace add andomccall/super-harness, then claude plugin install super-harness@super-harness"; fi

echo "== xcode and app store"
XS=$(xcode-select -p 2>/dev/null)
if [ -d /Applications/Xcode.app ]; then
  echo "$XS" | grep -q Xcode.app && row PASS "xcode selected" "$(xcodebuild -version 2>/dev/null | tr '\n' ' ')" || row FAIL "xcode selected" "points at $XS (admin block)"
  RT=$(xcrun simctl list runtimes 2>/dev/null | grep -c '^iOS'); [ "$RT" -ge 1 ] && row PASS "ios simulators" "$RT runtime(s)" || row FAIL "ios simulators" "none (admin block: xcodebuild -downloadPlatform iOS)"
else [ $IOS = 1 ] && row FAIL xcode "not installed (App Store, client's Apple ID)" || row INFO xcode "not installed (only for iOS builds)"; fi
A=$(ls ~/.appstoreconnect/private_keys/AuthKey_*.p8 2>/dev/null | head -1)
if [ -n "$A" ] && [ -f ~/.appstoreconnect/asc.env ]; then row PASS "app store connect key" "$(basename "$A"), ids in ~/.appstoreconnect/asc.env"
else [ $IOS = 1 ] && row FAIL "app store connect key" "missing (client makes a Team key; see client-mini.md mini6)" || row INFO "app store connect key" "missing (only for TestFlight)"; fi

echo
[ $FAILS = 0 ] && echo "READY: every check passed" || echo "NOT READY: $FAILS check(s) failed"
exit $FAILS
