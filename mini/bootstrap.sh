#!/bin/bash
# bootstrap.sh: set up a client's build mini from the kit. Safe to run again: each phase skips
# what's already done. Never types a password, never signs in; it prints the admin block and the
# client's sign-in steps instead.
#
#   bash ~/mini-kit/bootstrap.sh                 every phase below, in order
#   bash ~/mini-kit/bootstrap.sh ssh claude      only those phases
#
# Phases: admin tools shell quiet ssh repo claude heartbeat loop xcode check
# Reads: ~/mini-kit/snapshot (from snapshot.sh on the operator's laptop), ~/mini-kit/client.env
#   client.env holds CLIENT_SLUG, GIT_NAME, GIT_EMAIL, GH_USER, REPO (owner/name), REPO_DIR (default
#   ~/dev/<name>), MINI_NAME (optional: the one name, default <login>-mini), IOS=1|0, LOOP=1|0 (the build loop, default 1), OPERATOR_PHONE (optional: the
#   loop texts it on a crash or a gate). No secrets.
set -u
KIT="$(cd "$(dirname "$0")" && pwd)"; SNAP="$KIT/snapshot"; TODAY=$(date +%Y%m%d)
[ -f "$KIT/client.env" ] && source "$KIT/client.env"
: "${CLIENT_SLUG:=client}" "${GIT_NAME:=}" "${GIT_EMAIL:=}" "${GH_USER:=}" "${REPO:=}" "${REPO_DIR:=}" "${IOS:=0}" "${LOOP:=1}" "${OPERATOR_PHONE:=}"
# the login PATH first, so a tool the machine already has (a node in ~/.local, say) counts as installed
[ -f ~/.zprofile ] && source ~/.zprofile >/dev/null 2>&1
export PATH="$PATH:$HOME/.local/bin:/opt/homebrew/bin:/opt/homebrew/opt/libpq/bin"
has() { command -v "$1" >/dev/null 2>&1; }
# Intel Mac: Homebrew no longer installs there ("only supported on Apple Silicon"), so tools come
# from official x86_64 builds into ~/.local instead. Rosetta reports x86_64 too, so ask the chip.
INTEL=0; [ "$(uname -m)" = x86_64 ] && [ "$(sysctl -n hw.optional.arm64 2>/dev/null)" != 1 ] && INTEL=1
say() { printf "\n== %s\n" "$*"; }
still_wallpaper() {  # true when no aerial or default (moving) wallpaper is set for all displays
  python3 - <<'WP' 2>/dev/null
import plistlib, os, sys
d = plistlib.load(open(os.path.expanduser("~/Library/Application Support/com.apple.wallpaper/Store/Index.plist"), "rb"))
a = d.get("AllSpacesAndDisplays", {})
moving = [c.get("Provider") for k in ("Linked", "Desktop") for c in a.get(k, {}).get("Content", {}).get("Choices", [])
          if c.get("Provider") in ("default", "com.apple.wallpaper.choice.aerials")]
sys.exit(1 if moving else 0)
WP
}
HUMAN=()  # steps only a person can do, printed at the end
human() { HUMAN+=("$*"); }

phase_admin() {
  say "admin: what needs the Mac password"
  local need=0 b=""
  local n="${MINI_NAME:-$(whoami)-mini}"
  [ "$(scutil --get ComputerName 2>/dev/null)" = "$n" ] && [ "$(scutil --get LocalHostName 2>/dev/null)" = "$n" ] && [ "$(scutil --get HostName 2>/dev/null)" = "$n" ] \
    || { need=1; b+="sudo scutil --set ComputerName $n; sudo scutil --set LocalHostName $n; sudo scutil --set HostName $n"$'\n'; }
  [ $INTEL = 1 ] || has brew || { need=1; b+='NONINTERACTIVE=1 /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"'$'\n'; }
  pmset -g | grep -qE '^ sleep +0' && pmset -g | grep -qE 'autorestart +1' && pmset -g | grep -qE '^ disksleep +0' || { need=1; b+='sudo pmset -a sleep 0 disksleep 0 displaysleep 10 autorestart 1 womp 1'$'\n'; }
  nc -z -G 2 127.0.0.1 22 >/dev/null 2>&1 || { need=1; b+='sudo systemsetup -f -setremotelogin on'$'\n'; }
  nc -z -G 2 127.0.0.1 5900 >/dev/null 2>&1 || { need=1; b+='sudo launchctl enable system/com.apple.screensharing; sudo launchctl bootstrap system /System/Library/LaunchDaemons/com.apple.screensharing.plist'$'\n'; }
  [ "$(defaults read /Library/Preferences/com.apple.SoftwareUpdate AutomaticallyInstallMacOSUpdates 2>/dev/null)" = 0 ] || { need=1; b+='sudo defaults write /Library/Preferences/com.apple.SoftwareUpdate AutomaticallyInstallMacOSUpdates -bool false; sudo defaults write /Library/Preferences/com.apple.SoftwareUpdate CriticalUpdateInstall -bool true'$'\n'; }
  if [ -d /Applications/Xcode.app ]; then
    xcode-select -p 2>/dev/null | grep -q Xcode.app || { need=1; b+='sudo xcode-select -s /Applications/Xcode.app/Contents/Developer && sudo xcodebuild -license accept && sudo xcodebuild -runFirstLaunch'$'\n'; }
    [ "$(xcrun simctl list runtimes 2>/dev/null | grep -c '^iOS')" -ge 1 ] || { need=1; b+='sudo xcodebuild -downloadPlatform iOS'$'\n'; }
  fi
  if [ $need = 1 ]; then
    { echo 'sudo -v && \'; printf '%s' "$b" | sed 's/$/ \&\& \\/'; echo 'echo "ADMIN BLOCK DONE"'; } > "$KIT/admin-block.sh"
    human "Paste the admin block at the mini (or over Screen Sharing) in Terminal, then type the Mac password once:\n   bash ~/mini-kit/admin-block.sh\n   It prints ADMIN BLOCK DONE. Then run bootstrap.sh again. (Remote Login on a new macOS may also need Terminal in System Settings > Privacy > Full Disk Access; if systemsetup refuses, switch on General > Sharing > Remote Login by hand.)"
    echo "wrote $KIT/admin-block.sh:"; cat "$KIT/admin-block.sh"
  else echo "nothing needs the password"; fi
}

phase_tools() {
  say "tools"
  [ $INTEL = 1 ] && { tools_intel; return; }
  has brew || { echo "brew missing: run the admin block first"; return; }
  # install only what's missing: a tool already on the machine (another node, a hand-installed CLI)
  # is never replaced, so a running build keeps the versions it was built on
  local line cmd formula
  while read -r line; do
    case "$line" in tap\ *) brew tap "$(echo "$line" | cut -d'"' -f2)" </dev/null >/dev/null 2>&1; continue;; brew\ *) ;; *) continue;; esac
    formula=$(echo "$line" | cut -d'"' -f2); cmd=${formula##*/}
    case $cmd in libpq) cmd=psql;; esac
    has "$cmd" || { brew install "$formula" </dev/null >/dev/null 2>&1 && echo "  installed $formula" || echo "  FAILED $formula"; }
  done < "$KIT/Brewfile"
  # Docker for local Supabase: colima runs the engine and starts at login (brew services),
  # so `supabase start` works after a reboot with no app to open.
  if has colima; then
    colima status >/dev/null 2>&1 || colima start --cpu 4 --memory 6 --vm-type vz </dev/null >/dev/null 2>&1 || echo "  FAILED colima start"
    brew services list 2>/dev/null | grep -q '^colima *started' || brew services start colima >/dev/null 2>&1
  fi
  grep -q 'colima/default/docker.sock' ~/.zprofile 2>/dev/null || echo 'export DOCKER_HOST="unix://$HOME/.colima/default/docker.sock"' >> ~/.zprofile
  [ -d "/Applications/Google Chrome.app" ] || brew install --cask google-chrome 2>&1 | tail -1
  [ -d /Applications/Claude.app ] || brew install --cask claude 2>&1 | tail -1
  has vercel || npm install -g vercel@latest 2>&1 | tail -1
  has claude || curl -fsSL https://claude.ai/install.sh | bash 2>&1 | tail -2
  mkdir -p ~/.local/bin
  [ -x /Applications/Tailscale.app/Contents/MacOS/Tailscale ] && ln -sf /Applications/Tailscale.app/Contents/MacOS/Tailscale ~/.local/bin/tailscale
  [ -d /Applications/Tailscale.app ] || human "Install Tailscale from tailscale.com/download (standalone app, not the App Store one), sign in with the account decided at mini0b, then in the admin console disable key expiry for this machine."
  for t in git gh node pnpm supabase vercel claude direnv jq psql docker colima; do printf "  %-9s %s\n" $t "$(command -v $t >/dev/null && $t --version 2>&1 | head -1 || echo missing)"; done
}

# Intel: official x86_64 builds into ~/.local, no sudo, no Homebrew. Installs only what's missing.
# No psql, ffmpeg, docker or colima here: if a build needs `supabase start`, the client installs
# Docker Desktop for Intel (a GUI app) at the mini.
tools_intel() {
  local B=~/.local/bin T v u; mkdir -p "$B" ~/.local/opt; T=$(mktemp -d)
  gh_asset() { curl -fsSL "https://api.github.com/repos/$1/releases/latest" | python3 -c "
import json,sys,re
for a in json.load(sys.stdin)['assets']:
  if re.search(r'$2', a['name']): print(a['browser_download_url']); break"; }
  for f in ~/.zprofile ~/.zshrc; do grep -q '.local/bin' "$f" 2>/dev/null || echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$f"; done
  if ! has node; then  # node LTS from nodejs.org
    v=$(curl -fsSL https://nodejs.org/dist/index.json | python3 -c "import json,sys; print(next(r['version'] for r in json.load(sys.stdin) if r['lts']))")
    curl -fsSL "https://nodejs.org/dist/$v/node-$v-darwin-x64.tar.gz" | tar xz -C ~/.local/opt && rm -rf ~/.local/opt/node && mv ~/.local/opt/node-$v-darwin-x64 ~/.local/opt/node
    for x in node npm npx corepack; do [ -e ~/.local/opt/node/bin/$x ] && ln -sf ~/.local/opt/node/bin/$x "$B/$x"; done
  fi
  # global npm packages land in ~/.local (no sudo). Node 25 and later ship no corepack, so pnpm comes from npm.
  has npm && npm config set prefix ~/.local >/dev/null 2>&1
  has pnpm || npm i -g pnpm >/dev/null 2>&1
  has vercel || npm i -g vercel >/dev/null 2>&1
  has claude || curl -fsSL https://claude.ai/install.sh | bash >/dev/null 2>&1
  has gh || { u=$(gh_asset cli/cli 'macOS_amd64\.zip$') && curl -fsSL "$u" -o "$T/gh.zip" && (cd "$T" && unzip -q gh.zip && cp gh_*/bin/gh "$B/gh"); }
  has supabase || { u=$(gh_asset supabase/cli 'darwin_amd64\.tar\.gz$') && curl -fsSL "$u" | tar xz -C "$B" supabase; }
  has direnv || { u=$(gh_asset direnv/direnv 'darwin-amd64$') && curl -fsSL "$u" -o "$B/direnv" && chmod +x "$B/direnv"; }
  has jq || { u=$(gh_asset jqlang/jq 'jq-macos-amd64$') && curl -fsSL "$u" -o "$B/jq" && chmod +x "$B/jq"; }  # macOS 15 ships /usr/bin/jq
  xattr -dr com.apple.quarantine ~/.local 2>/dev/null; rm -rf "$T"
  [ -d "/Applications/Google Chrome.app" ] || human "Intel mini: install Google Chrome from google.com/chrome at the mini (no Homebrew here)."
  [ -d /Applications/Claude.app ] || human "Intel mini: install the Claude app from claude.ai/download at the mini (no Homebrew here)."
  [ -x /Applications/Tailscale.app/Contents/MacOS/Tailscale ] && ln -sf /Applications/Tailscale.app/Contents/MacOS/Tailscale "$B/tailscale"
  [ -d /Applications/Tailscale.app ] || human "Install Tailscale from tailscale.com/download (standalone app, not the App Store one), sign in with the account decided at mini0b, then in the admin console disable key expiry for this machine."
  [ "$LOOP" = 1 ] && ! has tmux && human "Intel mini: the build loop needs tmux, which has no official Intel build without Homebrew. Set LOOP=0 in client.env, or install tmux by hand (MacPorts, sudo port install tmux) and run bootstrap.sh loop."
  echo "Intel mac: tools from official x86_64 builds in ~/.local (no Homebrew). psql, ffmpeg and docker are left out: for supabase start, the client installs Docker Desktop for Intel."
  for t in git gh node pnpm supabase vercel claude direnv jq; do printf "  %-9s %s\n" $t "$(command -v $t >/dev/null && $t --version 2>&1 | head -1 || echo missing)"; done
}

phase_shell() {
  say "shell"
  touch ~/.zprofile ~/.zshrc
  [ $INTEL = 1 ] || grep -q 'brew shellenv' ~/.zprofile || echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
  grep -q '.local/bin' ~/.zprofile || echo 'export PATH="$HOME/.local/bin:/opt/homebrew/opt/libpq/bin:$PATH"' >> ~/.zprofile
  # file-based logins: the keychain only opens in the GUI session, never over ssh
  grep -q 'supabase-token' ~/.zprofile || echo '[ -f ~/.supabase-token ] && source ~/.supabase-token' >> ~/.zprofile
  grep -q 'claude-token' ~/.zprofile || echo '[ -f ~/.claude-token ] && source ~/.claude-token' >> ~/.zprofile
  grep -q 'direnv hook' ~/.zshrc || echo 'eval "$(direnv hook zsh)"' >> ~/.zshrc
  if [ -n "$GIT_EMAIL" ]; then git config --global user.name "$GIT_NAME"; git config --global user.email "$GIT_EMAIL"; fi
  git config --global init.defaultBranch main; git config --global pull.rebase false
  [ -f "$SNAP/gitconfig-extra" ] && while IFS='=' read -r k v; do [ -n "$k" ] && git config --global "$k" "$v"; done < "$SNAP/gitconfig-extra"
  echo "git author: $(git config --global user.name) <$(git config --global user.email)>"
}

phase_quiet() {
  say "quiet screen (no video on the login and lock screen)"
  # a build mini has no one watching it: the aerial screen saver and wallpaper only burn GPU and
  # download video. Screen saver off is a user setting, so it works over ssh.
  defaults -currentHost write com.apple.screensaver idleTime -int 0 && echo "screen saver: off"
  still_wallpaper && echo "wallpaper: still" || human "Wallpaper, at the mini (or over Screen Sharing): System Settings > Wallpaper, pick a still picture (Pictures or Colors), not a Landscape, Cityscape, Underwater or Earth aerial, and turn off Show as screen saver. The login and lock screen then stop playing video."
}

phase_ssh() {
  say "ssh"
  mkdir -p ~/.ssh && chmod 700 ~/.ssh
  [ -f ~/.ssh/id_ed25519 ] || ssh-keygen -t ed25519 -N "" -C "$(scutil --get LocalHostName) $CLIENT_SLUG build mini" -f ~/.ssh/id_ed25519 >/dev/null
  if ! grep -q '^Host github.com' ~/.ssh/config 2>/dev/null; then
    printf 'Host github.com\n  IdentityFile ~/.ssh/id_ed25519\n  IdentitiesOnly yes\n  AddKeysToAgent yes\n' >> ~/.ssh/config; chmod 600 ~/.ssh/config; fi
  ssh-keyscan -t ed25519 github.com 2>/dev/null >> ~/.ssh/known_hosts; sort -u -o ~/.ssh/known_hosts ~/.ssh/known_hosts
  if ssh -o BatchMode=yes -o ConnectTimeout=8 -T git@github.com 2>&1 | grep -q "successfully authenticated"; then echo "github over ssh: ok"
  elif gh api user >/dev/null 2>&1; then
    gh ssh-key add ~/.ssh/id_ed25519.pub --title "$(scutil --get LocalHostName) build mini" 2>&1 | tail -1 \
      || human "GitHub ssh: at the mini, as the client, run gh auth refresh -h github.com -s admin:public_key (it shows a code; the client approves it in their own browser), then run bootstrap.sh ssh again. It adds this mini's key to their account."
  else human "Sign gh in as the client first (see logins), then run bootstrap.sh ssh again."; fi
  # the operator's access key, from the snapshot
  [ -f "$SNAP/authorized_keys" ] && while read -r line; do [ -n "$line" ] && { grep -qF "$line" ~/.ssh/authorized_keys 2>/dev/null || echo "$line" >> ~/.ssh/authorized_keys; }; done < "$SNAP/authorized_keys"
  chmod 600 ~/.ssh/authorized_keys 2>/dev/null; true
}

phase_claude() {
  say "claude harness"
  [ -d "$SNAP/claude" ] || { echo "no snapshot at $SNAP/claude: run snapshot.sh on the laptop and push the kit"; return; }
  mkdir -p ~/.claude
  for item in CLAUDE.md rules agents skills hooks; do
    [ -e "$SNAP/claude/$item" ] || continue
    if [ -e ~/.claude/$item ] && ! diff -rq "$SNAP/claude/$item" ~/.claude/$item >/dev/null 2>&1; then
      cp -R ~/.claude/$item ~/.claude/$item.pre-kit-$TODAY 2>/dev/null; fi
    if [ -d "$SNAP/claude/$item" ]; then mkdir -p ~/.claude/$item; rsync -a "$SNAP/claude/$item/" ~/.claude/$item/; else cp "$SNAP/claude/$item" ~/.claude/$item; fi
  done
  # rules only this mini keeps (rules/*.mini.md, written on the mini, never in the snapshot): the
  # snapshot's CLAUDE.md just replaced the old one, so import them again
  for f in ~/.claude/rules/*.mini.md; do [ -e "$f" ] || continue
    r="@rules/$(basename "$f")"; grep -qxF "$r" ~/.claude/CLAUDE.md || { echo "$r" >> ~/.claude/CLAUDE.md; echo "  kept mini-only rule $r"; }
  done
  if [ -f "$SNAP/claude/settings.json" ]; then
    [ -f ~/.claude/settings.json ] && cp ~/.claude/settings.json ~/.claude/settings.json.pre-kit-$TODAY
    # merge, don't replace: the snapshot wins where both set a value, and what only this mini has
    # (autoMode, a defaultMode its build loop needs, its own allow or deny lines) stays
    sed "s#__HOME__#$HOME#g" "$SNAP/claude/settings.json" | python3 -c '
import json, os, sys
snap = json.load(sys.stdin); p = os.path.expanduser("~/.claude/settings.json")
try: mini = json.load(open(p))
except Exception: mini = {}
def merge(s, m):
    if isinstance(s, dict) and isinstance(m, dict):
        return {**{k: v for k, v in m.items() if k not in s}, **{k: merge(v, m[k]) if k in m else v for k, v in s.items()}}
    if isinstance(s, list) and isinstance(m, list):
        return s + [x for x in m if x not in s]
    return s
json.dump(merge(snap, mini), open(p, "w"), indent=2)
kept = sorted(k for k in mini if k not in snap)
if kept: print("  kept mini-only settings: " + ", ".join(kept))'
  fi
  if [ -f "$SNAP/plugins.txt" ]; then
    if has claude; then
      while read -r kind a b; do case $kind in
        marketplace) if claude plugin marketplace add "$a" >/dev/null 2>&1 || claude plugin marketplace update "${a##*/}" >/dev/null 2>&1; then echo "  marketplace $a"; else echo "  FAIL marketplace $a: run claude plugin marketplace add $a (is claude signed in?)"; fi;;
        plugin) if claude plugin install "$a" >/dev/null 2>&1; then echo "  plugin $a"; else echo "  FAIL plugin $a: run claude plugin install $a (is claude signed in?)"; fi;; esac; done < "$SNAP/plugins.txt"
    else echo "  FAIL plugins: claude isn't on PATH yet, so none installed; run bootstrap.sh claude again after tools"; fi
  fi
  echo "harness: $(ls ~/.claude/rules | grep -c '\.md$') rules, $(ls ~/.claude/agents 2>/dev/null | grep -c '\.md$') agents, $(ls ~/.claude/skills | wc -l | tr -d ' ') skills"
  human "Sign Claude in at the mini's screen: open the Claude app (Code tab) and sign in with the account decided at mini0d; then in Terminal run claude setup-token (it opens a browser to approve) and save the token it prints for ssh sessions: echo 'export CLAUDE_CODE_OAUTH_TOKEN=<token>' > ~/.claude-token; chmod 600 ~/.claude-token (the person at the mini types it). Then Remote Control, in the Claude app: Settings > Claude Code, set Use Remote Control from your phone and other devices to Continue and start new sessions, add Claude to System Settings > General > Login Items, and once the repo is cloned add its folder to the Folders list."
}

phase_repo() {
  say "repo"
  [ -n "$REPO" ] || { echo "REPO unset in client.env: skipped"; return; }
  gh api user >/dev/null 2>&1 || { echo "gh not signed in: skipped"; return; }
  local dir="${REPO_DIR:-$HOME/dev/${REPO#*/}}"; mkdir -p ~/dev
  [ -d "$dir/.git" ] || git clone "git@github.com:$REPO.git" "$dir" 2>&1 | tail -1 || gh repo clone "$REPO" "$dir"
  cd "$dir" || return
  # env from Vercel itself, as the client: nothing secret travels from the laptop
  if vercel whoami >/dev/null 2>&1; then
    local web="."; [ -f vercel.json ] || { for d in web app apps/web; do [ -f "$d/package.json" ] && web=$d && break; done; }
    [ -f .env.local ] || { (cd "$web" && vercel link --yes >/dev/null 2>&1 && vercel env pull .env.local --yes >/dev/null 2>&1 && echo "env pulled from Vercel into $web/.env.local"); }
  fi
  # install only into a fresh checkout: npm ci deletes node_modules first, which breaks a build or
  # session already running in this repo. Packages after that are the build's job, not the kit's.
  local pkg; for pkg in package.json web/package.json; do [ -f "$pkg" ] || continue; local d; d=$(dirname "$pkg")
    if [ -d "$d/node_modules" ]; then echo "node_modules already in $d: install skipped"
    elif [ -f "$d/pnpm-lock.yaml" ]; then (cd "$d" && pnpm install --frozen-lockfile >/dev/null 2>&1 && echo "pnpm install ok in $d")
    elif [ -f "$d/package-lock.json" ]; then (cd "$d" && npm ci >/dev/null 2>&1 && echo "npm ci ok in $d"); fi; done
  git log -1 --format="repo at %h, last author %an <%ae>"
}

phase_heartbeat() {
  say "heartbeat"
  mkdir -p ~/mini-health ~/Library/LaunchAgents
  cat > ~/mini-health/heartbeat.sh <<'HB'
#!/bin/bash
# writes ~/mini-health/heartbeat.json; the operator's laptop reads it over ssh
source ~/.zprofile >/dev/null 2>&1
ok() { "$@" >/dev/null 2>&1 && echo true || echo false; }
printf '{"at":"%s","host":"%s","uptime":"%s","disk_free_gb":%s,"gh":%s,"supabase":%s,"vercel":%s,"github_ssh":%s}\n' \
  "$(date -u +%FT%TZ)" "$(scutil --get LocalHostName)" "$(uptime | sed 's/.*up \([^,]*\),.*/\1/')" "$(df -g / | awk 'NR==2{print $4}')" \
  "$(ok gh api user)" "$(ok supabase projects list)" "$(ok vercel whoami)" \
  "$(ssh -o BatchMode=yes -o ConnectTimeout=8 -T git@github.com 2>&1 | grep -q successfully && echo true || echo false)" > ~/mini-health/heartbeat.json
HB
  chmod +x ~/mini-health/heartbeat.sh
  local plist=~/Library/LaunchAgents/mini.heartbeat.plist
  cat > $plist <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>mini.heartbeat</string>
<key>ProgramArguments</key><array><string>/bin/bash</string><string>$HOME/mini-health/heartbeat.sh</string></array>
<key>StartInterval</key><integer>900</integer><key>RunAtLoad</key><true/>
<key>StandardErrorPath</key><string>$HOME/mini-health/heartbeat.err</string>
</dict></plist>
PL
  launchctl bootout gui/$(id -u) $plist >/dev/null 2>&1
  launchctl bootstrap gui/$(id -u) $plist 2>/dev/null || launchctl load $plist 2>/dev/null
  sleep 3
  if launchctl print gui/$(id -u)/mini.heartbeat >/dev/null 2>&1; then echo "loaded: $(cat ~/mini-health/heartbeat.json 2>/dev/null)"
  else echo "loads at the next sign-in at the screen (no GUI session yet)"; fi
}

phase_loop() {
  say "build loop"
  [ "$LOOP" = 1 ] || { echo "LOOP=0 in client.env: skipped"; return; }
  has tmux || { echo "tmux missing: run bootstrap.sh tools first"; return; }
  local dir="${REPO_DIR:-$HOME/dev/${REPO#*/}}"; [ -d "$dir/.git" ] || { echo "no repo at $dir yet: run bootstrap.sh repo first"; return; }
  [ -f ~/.tmux.conf ] || cp "$KIT/loop/tmux.conf" ~/.tmux.conf
  # the queue lives in the repo, untracked; a LOOP.md already there is the build's own and stays
  mkdir -p "$dir/.claude/build-queue"/{todo,doing,done,blocked}
  [ -f "$dir/.claude/build-queue/LOOP.md" ] || fill "$KIT/loop/LOOP.md" > "$dir/.claude/build-queue/LOOP.md"
  # a loop already running here (its own scripts, its own LaunchAgent) is never replaced
  if [ -f ~/ops/build-loop/run.sh ]; then echo "~/ops/build-loop already set up: left as it is"
  else
    mkdir -p ~/ops/build-loop ~/Library/LaunchAgents
    fill "$KIT/loop/start.sh" > ~/ops/build-loop/start.sh; fill "$KIT/loop/run.sh" > ~/ops/build-loop/run.sh
    chmod +x ~/ops/build-loop/*.sh
    local plist=~/Library/LaunchAgents/mini.buildloop.plist
    cat > $plist <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>mini.buildloop</string>
<key>ProgramArguments</key><array><string>/bin/zsh</string><string>$HOME/ops/build-loop/start.sh</string></array>
<key>RunAtLoad</key><true/>
</dict></plist>
PL
    launchctl bootstrap gui/$(id -u) $plist 2>/dev/null || launchctl load $plist 2>/dev/null
    echo "build loop: tmux session build, window worker (tmux attach -t build)"
  fi
  human "Build loop: the worker needs Claude signed in (the Claude step above). Once it is, tmux attach -t build, window worker: it should say it's working the queue, and ~/ops/build-loop/progress.log gets a line each tick. A lapsed login stops it: /login there, then ~/ops/build-loop/run.sh."
}
fill() { sed -e "s#__REPO_DIR__#${REPO_DIR:-$HOME/dev/${REPO#*/}}#g" -e "s#__GIT_NAME__#${GIT_NAME:-the repo owner}#g" -e "s#__OPERATOR_PHONE__#${OPERATOR_PHONE}#g" "$1"; }

phase_xcode() {
  say "xcode, app store connect"
  [ "$IOS" = 1 ] || { echo "IOS=0 in client.env: skipped"; return; }
  [ -d /Applications/Xcode.app ] || human "Xcode: at the mini, open the App Store signed in with the client's Apple ID (the one on their Apple Developer team), get Xcode, open it once. Then run bootstrap.sh admin."
  mkdir -p ~/.appstoreconnect/private_keys && chmod 700 ~/.appstoreconnect ~/.appstoreconnect/private_keys
  [ -f ~/.appstoreconnect/asc.env ] || printf '# App Store Connect API key ids (not secret). The .p8 sits in private_keys/, mode 600.\nASC_KEY_ID=\nASC_ISSUER_ID=\nASC_TEAM_ID=\n' > ~/.appstoreconnect/asc.env
  ls ~/.appstoreconnect/private_keys/AuthKey_*.p8 >/dev/null 2>&1 \
    || human "TestFlight key: the client (Account Holder or Admin) makes a Team key in App Store Connect > Users and Access > Integrations > App Store Connect API, role Admin, downloads AuthKey_<id>.p8 once, and drops it at the mini into ~/.appstoreconnect/private_keys/ (Finder, Go to Folder). They type the Key ID, Issuer ID and Team ID into ~/.appstoreconnect/asc.env. Nobody pastes the .p8 into chat."
  chmod 600 ~/.appstoreconnect/private_keys/*.p8 2>/dev/null; true
}

phase_check() { say "check"; bash "$KIT/check.sh" ${GH_USER:+--gh-user "$GH_USER"} ${GIT_EMAIL:+--git-email "$GIT_EMAIL"} ${MINI_NAME:+--name "$MINI_NAME"} $( [ "$IOS" = 1 ] && echo --ios ); }

PHASES=("$@"); [ ${#PHASES[@]} = 0 ] && PHASES=(admin tools shell quiet ssh repo claude heartbeat loop xcode check)
for p in "${PHASES[@]}"; do "phase_$p"; done
if [ ${#HUMAN[@]} -gt 0 ]; then
  say "only a person can do these (the client signs in; nobody pastes a password or key into chat)"
  i=1; for h in "${HUMAN[@]}"; do printf "%d. %b\n" $i "$h"; i=$((i+1)); done
  if ! gh api user >/dev/null 2>&1 || ! supabase projects list >/dev/null 2>&1 || ! vercel whoami >/dev/null 2>&1; then
    printf "%d. %b\n" $i "Logins, at the mini, as the client (each prints a code or opens a browser; the client approves in their own account):\n   gh auth login --hostname github.com --git-protocol ssh --web --insecure-storage   (insecure-storage: a file token, so it works over ssh)\n   supabase login   then save the token for ssh sessions: echo 'export SUPABASE_ACCESS_TOKEN=<token>' > ~/.supabase-token; chmod 600 ~/.supabase-token (the client types it)\n   vercel login\n   Trap: a browser already signed in as the operator links the mini to the wrong account. Use a Chrome profile that's the client's."
  fi
fi
