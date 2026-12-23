#!/bin/bash
# connect.sh: the operator's laptop side of a client mini. Run on the laptop.
#
#   bash connect.sh key  <alias>                       make the access key; print the line the client pastes
#   bash connect.sh host <alias> <tailscale-ip> <user> add the ssh alias to ~/.ssh/config, test it
#   bash connect.sh push <alias> <client.env> [--strip-names]
#                                                      copy the kit, the snapshot and client.env, run bootstrap
#   bash connect.sh check <alias>                      run check.sh on the mini, read its heartbeat
#   bash connect.sh screen <alias>                     open Screen Sharing on the mini, as its login
#
# One name per mini: the alias, the computer name, the local host name, the host name and the
# Tailscale machine name are all <login>-mini (or MINI_NAME in client.env), the login its short name.
#
# --strip-names: before pushing, drop every snapshot file that names a client listed in
# ~/.mini-kit/client-names.txt other than this one (CLIENT_SLUG in client.env).
set -eu
KIT="$(cd "$(dirname "$0")" && pwd)"; SNAP="${MINI_SNAPSHOT:-$HOME/.mini-kit/snapshot}"
cmd="${1:-}"; alias_="${2:-}"; [ -n "$cmd" ] && [ -n "$alias_" ] || { sed -n 2,16p "$0"; exit 1; }
# the alias's own IdentityFile when ~/.ssh/config has one, else the name `key` makes
KEY=$(awk -v a="$alias_" 'tolower($1)=="host"{m=0; for(i=2;i<=NF;i++) if($i==a) m=1} m && tolower($1)=="identityfile"{print $2; exit}' ~/.ssh/config 2>/dev/null)
KEY="${KEY/#\~/$HOME}"; [ -n "$KEY" ] || KEY=~/.ssh/${alias_}_ed25519
case "$cmd" in
key)
  [ -f "$KEY" ] || ssh-keygen -t ed25519 -N "" -C "${alias_}-operator-access" -f "$KEY" >/dev/null
  echo "The client pastes this in Terminal at the mini (one line). It prints MINI READY:"
  echo
  echo "mkdir -p ~/.ssh && chmod 700 ~/.ssh && echo \"$(cat "$KEY.pub")\" >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys && echo \"MINI READY: \$(scutil --get LocalHostName) \$(whoami)\""
  ;;
host)
  ip="${3:?tailscale ip}"; user="${4:?mac user}"
  [ "$alias_" = "$user-mini" ] || echo "note: the alias $alias_ isn't $user-mini; the mini's names follow MINI_NAME=$alias_ in client.env, or rename the alias"
  grep -q "^Host $alias_\$" ~/.ssh/config 2>/dev/null || printf '\nHost %s\n  HostName %s\n  User %s\n  IdentityFile %s\n  IdentitiesOnly yes\n  ServerAliveInterval 30\n' "$alias_" "$ip" "$user" "$KEY" >> ~/.ssh/config
  ssh -o ConnectTimeout=10 -o StrictHostKeyChecking=accept-new "$alias_" 'echo "connected: $(scutil --get LocalHostName) as $(whoami)"'
  echo
  echo "Claude app on this laptop: add an SSH connection named $alias_ with host $alias_ (the alias"
  echo "above; it already carries the Tailscale address, user and key, so no URL or password is"
  echo "typed). Then save a preset on it with the repo folder on the mini as its default folder."
  ;;
push)
  envf="${3:?client.env}"
  if [ "${4:-}" = "--strip-names" ] && [ ! -s ~/.mini-kit/client-names.txt ]; then
    echo "stopped: --strip-names needs ~/.mini-kit/client-names.txt (one client name per line); nothing was pushed"; exit 1; fi
  [ -d "$SNAP" ] || bash "$KIT/snapshot.sh" "$SNAP"
  stage=$(mktemp -d); rsync -a "$KIT/" "$stage/"; rsync -a "$SNAP/" "$stage/snapshot/"; cp "$envf" "$stage/client.env"
  cp "$KEY.pub" "$stage/snapshot/authorized_keys"
  if [ "${4:-}" = "--strip-names" ] && [ -f ~/.mini-kit/client-names.txt ]; then
    slug=$(. "$envf"; echo "${CLIENT_SLUG:-}")
    while read -r n; do [ -z "$n" ] && continue; echo "$n" | grep -qi -- "$slug" && continue
      grep -rIilw -- "$n" "$stage/snapshot/claude" 2>/dev/null | while read -r f; do echo "stripped ($n): ${f#$stage/snapshot/}"; rm -f "$f"; done
    done < ~/.mini-kit/client-names.txt
  fi
  rsync -a --delete "$stage/" "$alias_:mini-kit/"; rm -rf "$stage"
  ssh -t "$alias_" 'bash ~/mini-kit/bootstrap.sh'
  ;;
check)
  ssh "$alias_" 'bash ~/mini-kit/check.sh $( . ~/mini-kit/client.env 2>/dev/null; [ -n "${MINI_NAME:-}" ] && echo --name $MINI_NAME; [ -n "${GH_USER:-}" ] && echo --gh-user $GH_USER; [ -n "${GIT_EMAIL:-}" ] && echo --git-email $GIT_EMAIL; [ "${IOS:-0}" = 1 ] && echo --ios ); echo; echo heartbeat: $(cat ~/mini-health/heartbeat.json 2>/dev/null || echo none)'
  ;;
screen)
  hn=$(ssh -G "$alias_" | awk '$1=="hostname"{print $2}'); u=$(ssh -G "$alias_" | awk '$1=="user"{print $2}')
  echo "Screen Sharing: $alias_ ($u at $hn). The Mac password for $u is the one it asks for."
  open "vnc://$u@$hn"
  ;;
*) sed -n 2,16p "$0"; exit 1;;
esac
