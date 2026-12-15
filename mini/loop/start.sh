#!/bin/zsh
# Idempotent: makes tmux session `build` with the worker in window `worker`. A LaunchAgent runs it at login.
export PATH="$HOME/.local/bin:/opt/homebrew/bin:$PATH"
D="__REPO_DIR__"; S=build
tmux has-session -t $S 2>/dev/null || tmux new -d -s $S -c "$D"
tmux list-windows -t $S -F '#W' | grep -qx worker || tmux new-window -d -t $S -n worker -c "$D" "$HOME/ops/build-loop/run.sh"
