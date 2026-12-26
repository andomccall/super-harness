---
name: trueup
description: >-
  The true-up: search every place a client asks for things (email, call logs, design
  artifacts, feedback, the agreed scope), check each ask against the live app, and give one
  master table of done, outstanding and missed, with a fix for each and the agent or skill
  change that stops a repeat. Lists every open PR and unmerged branch too, and flags the orphaned ones. Runs by itself after SH1 mh4.2, and any time on command. Use when
  someone types "/trueup", "/trueup mail calls", "/trueup open", or says "true up", "true-up",
  "what did we miss", "what's outstanding", "orphaned PRs", "did we build everything they asked for", "audit
  the client's requests", "master list of asks". Not a bookkeeping or payroll true-up.
---

# /trueup: everything asked for, against what's live

The step: `${CLAUDE_PLUGIN_ROOT}/play/uh/trueup.md` (TU0 to TU9). Read it and run it in order;
where this file and the step differ, the step wins.

| Typed | Runs |
|---|---|
| `/trueup` | all of it: every lane, the live check, the table, the fixes, the leaks |
| `/trueup mail calls` | only those lanes (mail, calls, design, record, code), then the rest of the step; § Coverage names the lanes left out, and they keep their old window |
| `/trueup open` | no new search: re-checks the rows still open in `trueup.md` against the live app, and lists open PRs and branches fresh |

First line back, before running: one plain sentence on what this checks. It builds and sends nothing until the person says yes, and never closes a PR or deletes a branch on its own.

## Before the search

1. Find the client's repo (`git fetch`, work from origin/main) and the run folder
   (`${CLAUDE_PLUGIN_ROOT}/play/glossary.md`, Run folder). No `run.md`: use the same folder and say
   the run has no log; offer `/uh` after.
2. Check each lane's connector with one real read (mail, call recordings, artifacts, the browser).
   Name a missing one now, with what to connect. Go on with the others.
3. Say back the window, the people and the lanes in one line, then start. Don't wait for a yes.

## The search

Spawn one `super-harness:sweep` per lane, each with its lane, the window, the people list and its
output path. Audits already running or finished in other sessions count (TU2e): take their output,
convert it to the shape in § Files, and don't search the same thing twice.

## Files

Each run gets a new folder, `trueup/<date>/`, never overwritten, and updates `trueup.md`. Before writing or
converting any of them, read `${CLAUDE_PLUGIN_ROOT}/skills/trueup/references/files.md`: the shape of each lane's
file, `app.md`, `recheck.md` and `code.md`, the master table, what each status needs, and § Outstanding.

Check it: `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/trueup.mjs <run folder>/trueup.md`. Ship on "ok"; only a
"never read: <lane>" or "code not read whole" line may stand, and it leads the report.

## The report

In chat: the outstanding table, the orphaned PRs and branches with what to do about each, one line of counts from the script, the numbered questions, what
couldn't be read (a lane never read goes first), and the leak changes. Then one question: which
fixes to build. The client can read these files: nothing in them the builder wouldn't show them.
