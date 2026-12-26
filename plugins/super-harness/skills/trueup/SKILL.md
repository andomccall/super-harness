---
name: trueup
description: >-
  The true-up: search every place a client asks for things (email, call logs, design
  artifacts, feedback, the signed scope), check each ask against the live app, and give one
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
convert it to the shape below, and don't search the same thing twice.

## Files

Each run gets a new folder, `trueup/<date>/` (then `<date>-2`), never overwritten; each lane read writes
`<lane>.md` in it. Row ids: M mail, C calls, D design, R record, numbered
on from the last run's highest, so an id is never reused.

```markdown
# mail, 2026-01-05
Window: 2025-10-01 to 2026-01-05
Status: complete
Read: 214 emails, 31 attachments
Not read: 2 scanned PDFs (name them), or "none"
Changed at source: none

| Id | Date | Who | Ask | Source | Note |
|---|---|---|---|---|---|
| M-001 | 2025-10-04 | Owner | "export the list to Excel" | <link or message id> | |
```

Status is `complete` when everything in the window was listed and opened, bar what `Not read:` names;
else `incomplete: <why>` (a connector signed out). Only a complete read moves the lane's window.

`app.md` and `recheck.md` hold one table. Verdict: `live`, `partial`, `not live`, `preview` or `not checked`.

```markdown
| Row | Verdict | Role | Date | Seen | PR |
|---|---|---|---|---|---|
| T-001 | live | manager | 2026-01-05 | file downloads with 40 rows | 41 |
```

`code.md` keeps the same head lines, with no Window: `Status:`, `Listed: 2 open PRs, 1 unmerged branch`,
`Not read:`, `Changed at source: none`. Then a row each, and § Open code in `trueup.md` holds the same rows:

```markdown
| Id | PR or branch | Last commit | By | Does |
|---|---|---|---|---|
| P-001 | PR 52 | 2026-01-03 | build | adds the late job text |

| Id | PR or branch | Ask | Recommend | Why |
|---|---|---|---|---|
| P-001 | PR 52 | T-004 | finish | the ask is still open |
| P-002 | branch old-nav | orphaned | ask | no ask names a nav change |
```

The master table in `trueup.md` § Master. Row ids never change between runs:

```markdown
| Id | Ask | Who | Asked | From | Status | Evidence | Fix | Owner | Tracked |
|---|---|---|---|---|---|---|---|---|---|
| T-001 | Export the list | Owner | 2025-10-04 | M-001, C-007 | done | live 2026-01-05 as manager: file downloads, PR 41 | none | none | yes |
```

| Status | Means | It needs |
|---|---|---|
| `done` | seen working in the live app | Evidence "live <date> as <role>: ...", matching a `live` row in `app.md` |
| `partial` | live, but not all of the ask | what's missing, Fix, Owner |
| `not live` | built, not on the live app | the branch or PR, Fix, Owner |
| `outstanding` | not built | Fix, Owner |
| `unverified` | couldn't be checked, or seen only on a preview | why, Fix (what would check it), Owner |
| `superseded` | a later decision replaced it | Evidence naming the T row that won |
| `declined` | someone with the say said no, or it isn't an ask | who and when, or why |
| `question` | only a person can settle it | Fix holding the question and its default, Owner |

Tracked: `yes`, or `no: <the leak>` for a miss. § Outstanding is the same open rows, most
important first: `| Id | Ask | Who | Asked | Status | Missed? | Fix | Owner |`.

Check it: `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/trueup.mjs <run folder>/trueup.md`. Ship on "ok"; only a
"never read: <lane>" or "code not read whole" line may stand, and it leads the report.

## The report

In chat: the outstanding table, the orphaned PRs and branches with what to do about each, one line of counts from the script, the numbered questions, what
couldn't be read (a lane never read goes first), and the leak changes. Then one question: which
fixes to build. The client can read these files: nothing in them the builder wouldn't show them.
