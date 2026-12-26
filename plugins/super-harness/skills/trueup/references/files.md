# True-up files: the shapes

Read by whoever writes one of these files: the `sweep` agent (`<lane>.md`, `app.md`, `recheck.md`) and
`scout` (`trueup.md`). `play/scripts/trueup.mjs` reads the same shapes, so keep the headers and words as they are.

## The dated folder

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

## The master table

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
