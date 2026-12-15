---
name: objective
description: "Set a client run's objective before any super harness starts: a short term (about 90 days) and a long term (up to 12 months) line, each a number with a baseline or a plain outcome with its test. Use at UH0.2, when the operator says \"what's the goal\", \"set the objective\", \"3 month and 1 year\", or when a step can't say what it serves."
---

# The objective

Step file (owns the shape and the exit; where they differ, the step wins): `${CLAUDE_PLUGIN_ROOT}/play/uh/uh0.2-objective.md`.

## Do
1. Read the run's `run.md`, the first call's notes and anything the client wrote down.
2. Ask the owner, in their words: what has to be different in 90 days? In a year?
3. Write each answer as one line. Two kinds, both fine:
   - a number: today's baseline (or "not measured"), the target, where it's read, who reads it
   - an outcome: what's true, and the test that proves it ("Sunbase turned off", "100% of jobs in our build")
3a. When a noun can mean two scopes ("monthly update", "my clients"), ask it as a question; don't pick one. Put every spec the owner said (length, format, language, channel) in a Test.
4. Turn activities into results: "build a CRM" becomes "the team stops using the spreadsheet".
5. Write what's out: things mentioned that this run won't move.
6. Read it back; record the owner's yes with the date.

## Output
`docs/clients/<slug>/objective.md`:

```markdown
| | Short term (by <date>) | Long term (by <date>) |
|---|---|---|
| The line | | |
| Kind | number / outcome | number / outcome |
| Today | | |
| How we'll know | | |

Out: ...
Agreed: <owner>, <date>
```

## Exit
- both horizons filled, each a result
- every number has a baseline and a source; every outcome has its test
- the owner's yes, dated (`ledger` checks numbers; `critic` checks the rest)
