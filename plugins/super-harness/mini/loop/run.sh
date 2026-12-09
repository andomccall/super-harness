#!/bin/zsh -l
# Runs inside tmux session `build`. Keeps one Claude build worker alive on the queue in LOOP.md.
# Three exits inside 10 minutes: stop, and text the operator when OPERATOR_PHONE is set.
cd "__REPO_DIR__" || exit 1
LOG=$HOME/ops/build-loop/progress.log; PHONE="__OPERATOR_PHONE__"
typeset -a exits
while true; do
  echo "$(date '+%F %T') worker start" >> "$LOG"
  claude --permission-mode bypassPermissions --name "mini build loop" \
    "/loop Work the build queue per .claude/build-queue/LOOP.md"
  rc=$?; now=$(date +%s); exits+=($now)
  echo "$(date '+%F %T') worker exited ($rc)" >> "$LOG"
  recent=0; for t in $exits; do (( now - t < 600 )) && (( recent++ )); done
  if (( recent >= 3 )); then
    echo "$(date '+%F %T') worker exited 3x in 10 min, stopped" >> "$LOG"
    [ -n "$PHONE" ] && osascript -e "tell application \"Messages\" to send \"$(scutil --get LocalHostName) build loop crashed 3x, stopped. tmux attach -t build\" to buddy \"$PHONE\" of (1st account whose service type = iMessage)" 2>/dev/null
    echo "Stopped after 3 quick exits (a lapsed login is the usual cause: /login, then rerun ~/ops/build-loop/run.sh)"
    exec zsh
  fi
  sleep 30
done
