# SH1 The one page plan: template

The whole build on one page, two columns, written by `scout` at mh1.2d from Discovery. The
owner edits it and signs it with the contract at mh1.4. It sits at the top of the Build Hub's
Overview ([build-hub.md](build-hub.md)). One page means one page: 550 words or fewer, the diagram 100
columns or narrower. If it doesn't fit, the scope isn't clear yet.

Copy this into `docs/clients/<slug>/plan.md` and fill every cell. A missing number is marked
"[unknown]", never invented.

```markdown
# <Client>: <build name>, one page plan

| Left | Right |
|---|---|
| **Objective, 90 days:** the line from `objective.md`, word for word, with its baseline | **Milestones:** build, test, rehearsal (replacements), full swap, each with a date |
| **Objective, 12 months:** the line from `objective.md`, word for word, with its baseline | **Team and stakeholders:** who builds, who decides, who signs, who uses it |
| **How we get there:** the epics in order, one line each, first the release that gets the 90 day line's users working; what's cut | **Budget:** the build price, monthly running costs with their caps, migration time and cost, who pays |
| **Replaces:** N things in use, N rebuilt, N replaced differently, N cut by the owner (or "nothing") | **Market (go to market only):** the companies found, what they do, funding raised |

## System
<diagram: the apps and surfaces, sign-in, roles and who sees whose data, the database and its
main tables, where files are stored, the integrations, and for a replacement the migration path
(old system, exporter, import, new database)>
```

## Exit (checked at mh1.2)
- every cell is filled or marked "[unknown]"
- 550 words or fewer, the diagram 100 columns or narrower
- the two objective cells match `objective.md` exactly
- every milestone has a date; a replacement has the rehearsal before the swap
- every running cost names its cap or "cap unverified"
- the diagram shows every surface from `interview.md` and every role from `people-access.md`
