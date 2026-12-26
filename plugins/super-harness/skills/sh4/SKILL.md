---
name: sh4
description: Run SH4 Assurance for the current client, everything due today or one ring or step. Use when someone types "/sh4", "/sh4 mh1", "/sh4 mh4.3", "/sh4 quarter", "sh4.mh2", or says "run SH4", "send the monthly check-in", "run the quarter pass", "close our access".
---

# /sh4: run SH4 Assurance

The step table, when each step runs and what each kind of client gets:
`${CLAUDE_PLUGIN_ROOT}/play/sh4/README.md`. The runner is the `uh` skill: this command only picks
the steps, then runs each the way `uh` runs one step (rule 38: its writer, its checkers, its
skills, the Step log, `check-run.mjs`).

## Read the argument

| Typed | Runs |
|---|---|
| `/sh4` | every SH4 step due today, by the DUE rows of `uh-scan.mjs`; none due: say so, with the next date |
| `/sh4 quarter` | the quarter pass, due or not |
| `/sh4 mh2` (also `sh4.mh2`) | that ring's steps, due or not |
| `/sh4 mh4.3` | that one step, due or not |

mh1.4 Closing access runs only when it's named or a client is leaving, never as part of a ring.
A linked step runs from the file the table names and logs under that file's own label.

## Before the first step

1. Find the run: the `run.md` the repo's `AGENTS.md` or the person names. No run: say so and
   offer `/uh` (it starts at UH0.0, or UH0.8 Resume for a signed client).
2. Check the client is signed, or `run.md` § Mode carries the owner's dated line on rate and term.
   Neither: stop and say so. SH4 isn't picked at UH0.3, so there's no mode to check.
3. A build still in SH1 mh4: its close is that harness's own (`/sh1`). Only the check-in and the
   true-up can run beside it.
4. Say back the steps in full before starting: "TU month 2027-02, then SH4 mh4.3 month 2027-02".

## Run

Hand each step to `uh` § 2 to § 4, one at a time: the true-up before the check-in, always. A
quarter's Step cell ends "quarter YYYY-QN" and a monthly one's "month YYYY-MM". At a STOP, write
the packet and the recap and wait for the person's yes; at a gate, write the exact command, click
or draft and stop. Then report each step's verdict, what it found, and what's due next.

The full command card, the same for everyone on the team: `${CLAUDE_PLUGIN_ROOT}/play/uh/team-setup.md` § The command card.
