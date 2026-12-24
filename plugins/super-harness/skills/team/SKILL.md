---
name: team
description: Set up a client's team on the Super Harness: the owner first, then each person who runs the agent, uses the build or sells, on the same standard commands. Use when someone types "/team", or says "set up the team", "add a rep", "onboard the ops lead", "new hire needs access", "someone's leaving".
---

# /team: team setup

Runs the play's team setup step: `${CLAUDE_PLUGIN_ROOT}/play/uh/team-setup.md` (team1 to team7).
Writer `scout`, checkers `critic` and, for a seat that reaches regulated data, `compliance`.

- No `team.md` for the client yet: pass 1, the owner first (team1, team2).
- `team.md` exists: one row per person named; a person leaving runs team6.
- Every invite and every access grant is a gate: draft it, wait for the owner's yes in chat, and
  the owner clicks. Never type a password, a code or a key for anyone.
- Log the row in `run.md` § Step log like any step, and run `check-run.mjs`.
