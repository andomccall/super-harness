---
name: sh2
description: Run SH2 Sales and marketing (Sell, Market, Train, Learn) for the current client run, whole or up to a stop point. Use when someone types "/sh2", "/sh2 mh2", "/sh2 mh1-mh2", "/sh2 mh1.3", "sh2.mh2", or says "run SH2", "push SH2 to mh2".
---

# /sh2: run SH2 Sales and marketing (Sell, Market, Train, Learn)

The play's runner is the `uh` skill. This command only sets where SH2 starts and where it stops,
then runs every step in between the way `uh` runs one step (rule 38: the registry row, its writer,
its checkers, its skills, the Step log, `check-run.mjs` "ok").

## Read the argument

| Typed | Starts | Stops |
|---|---|---|
| `/sh2` | the first SH2 step the run's § Step log doesn't show passed | the end of SH2 mh4 |
| `/sh2 mh2` (also `sh2.mh2`) | as above | the last step of mh2 (mh2.4), and its STOP if it has one |
| `/sh2 mh1-mh2` | the first unpassed step of mh1 | the end of mh2 |
| `/sh2 mh1.3` | as above | after step mh1.3 |

A label is an address (rule 30): every step and sub-step between start and stop runs, in order.
Nothing is skipped because it isn't named. A step the log shows passed, or one UH0.8 Resume marked
met or past, isn't rerun. A step that failed runs again first.

## Before the first step

1. Find the run: the `run.md` the repo's `AGENTS.md` or the person names. No run: say so and
   offer `/uh` (it starts at UH0.0, or UH0.8 Resume for work that's live, in use or already agreed, with no run file).
2. Check SH2 is in the run's mode (UH0.3). If it isn't, stop and say so: a mode change is the
   owner's call.
3. Check the front door: UH0.0 to UH0.7 met or passed for this client (or UH0.8 Resume). A missing
   one runs first, by `uh`.
4. Say back the range in full addresses before starting: "SH2 mh1.1 to SH2 mh2.4, stops at the
   SH2 mh2.4 STOP".

## Run

Hand each step to `uh` § 2 to § 4, one at a time. At the end of each mini harness, start
a fresh session for the next and carry on there, or here if you can't start one (rule 49). STOPs and gates still hold: at a STOP, write the
packet and the recap and wait for the person's yes; at a gate, write the exact command or diff and
stop. Reaching the stop point is the end of the command: write the next step into `run.md` and
report the range run, each step's verdict, and the stop it ended on.

The full command card, the same for everyone on the team: `${CLAUDE_PLUGIN_ROOT}/play/uh/team-setup.md` § The command card.
