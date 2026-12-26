---
name: sh1
description: Run SH1 Build for the current client run, whole or up to a stop point. Use when someone types "/sh1", "/sh1 mh2", "/sh1 mh1-mh2", "/sh1 mh1.3", "sh1.mh2", or says "run SH1", "push SH1 to mh2", "take SH1 through design".
---

# /sh1: run SH1 Build

The play's runner is the `uh` skill. This command only sets where SH1 starts and where it stops,
then runs every step in between the way `uh` runs one step (rule 38: the registry row, its writer,
its checkers, its skills, the Step log, `check-run.mjs` "ok").

## Read the argument

| Typed | Starts | Stops |
|---|---|---|
| `/sh1` | the first SH1 step the run's § Step log doesn't show passed | the end of SH1 mh4 |
| `/sh1 mh2` (also `sh1.mh2`) | as above | the last step of mh2 (mh2.4), and its STOP if it has one |
| `/sh1 mh1-mh2` | the first unpassed step of mh1 | the end of mh2 |
| `/sh1 mh1.3` | as above | after step mh1.3 |

A label is an address (rule 30): every step and sub-step between start and stop runs, in order.
Nothing is skipped because it isn't named. A step the log shows passed, or one UH0.8 Resume marked
met or past, isn't rerun. A step that failed runs again first. One exception: `/sh1 mh4.1` or `/sh1 mh4.2` on
software that's already live with its build closed, or built before this run, runs only that sweep again
(SH4's quarter, its Step cell tagged "quarter YYYY-QN", or UH0.8h), with no mode or front door check.

## Before the first step

1. Find the run: the `run.md` the repo's `AGENTS.md` or the person names. No run: say so and
   offer `/uh` (it starts at UH0.0, or UH0.8 Resume for work that's live, in use or already agreed, with no run file).
2. Check SH1 is in the run's mode (UH0.3). If it isn't, stop and say so: a mode change is the
   owner's call.
3. Check the front door: UH0.0 to UH0.7 met or passed for this client (or UH0.8 Resume). A missing
   one runs first, by `uh`.
4. Say back the range in full addresses before starting: "SH1 mh1.1 to SH1 mh2.4, stops at the
   SH1 mh2.4 STOP".

## Run

Hand each step to `uh` § 2 to § 4, one at a time. At the end of each mini harness, start
a fresh session for the next and carry on there, or here if you can't start one (rule 49). STOPs and gates still hold: at a STOP, write the
packet and the recap and wait for the person's yes; at a gate, write the exact command or diff and
stop. After SH1 mh4.2, run the true-up (`trueup` skill) before SH1 mh4.3: it's part of the range, not an extra.
Reaching the stop point is the end of the command: write the next step into `run.md` and
report the range run, each step's verdict, and the stop it ended on.

The full command card, the same for everyone on the team: `${CLAUDE_PLUGIN_ROOT}/play/uh/team-setup.md` § The command card.
