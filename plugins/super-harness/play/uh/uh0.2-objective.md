# UH0.2 The objective

Serves: both: it writes the short term and long term lines every other step's Serves line names,
so a step that can't say which line it moves doesn't run.
Runs in: every run, every mode, before any super harness starts. Entry: UH0.1 done, or [UH0.8](uh0.8-resume.md)
written (a resumed client's objective doesn't wait on the CRM record).
Agent: writer `scout` · checker `critic` (and `ledger` when a line is a number)
Skills: `objective` · `discovery` (the owner brief only) · `recap` (the STOP)
STOP: the client agrees the objective (the firm owner for the firm's own runs)

## Shape

Two horizons. Each line is either a number or a plain outcome (decisions): both are fine,
vague isn't.

| | Short term (about 90 days) | Long term (up to 12 months) |
|---|---|---|
| The line | what's true by then | what's true by then |
| Kind | a number, or an outcome | a number, or an outcome |
| Today | the baseline, or "not measured" | the baseline, or "not measured" |
| How we'll know | where it's read, who reads it | where it's read, who reads it |

A number: "proposals out within 2 days of the site visit, from 5 today, read from the CRM."
An outcome: "Sunbase turned off, 100% of jobs run in our build, checked on swap day."

## Input
- the UH0.1 record, the first call's notes, anything the client already wrote down

## Do
- UH0.2a Ask the owner, in their words: what has to be different in 90 days, and in a year.
- UH0.2b Write each as one line in the table. A number gets a baseline and a source; an
  outcome gets the test that proves it ("turned off", "100%", "signed").
- UH0.2c Cut any line that's an activity ("build a CRM") to its result ("the team stops using
  the spreadsheet").
- UH0.2d Write what's out: anything the client mentioned that this run won't move.
- UH0.2e Read it back to the owner and record their yes with the date.
- UH0.2f Write the STOP packet and recap ([stop-recap.md](stop-recap.md)).
- UH0.2g Once the aim is agreed, the main session puts it and the first rough look on the starter Hub ([build-hub.md](../sh1/build-hub.md) hub0).

## Output
- `docs/clients/<slug>/objective.md`, `stop-uh0.2.md` and `stop-uh0.2-recap.m4a`

## Exit
- both horizons filled, each line a result, not an activity
- every number has a baseline (or "not measured") and a source; every outcome has its test
- "not measured" on every line fails: at least one line has a baseline or a test
- the owner's yes, dated
- the STOP recap exists
- a later step whose Serves line can't point to a line here is rejected by the checker
- every concrete spec the owner said (a length, a format, a language, a channel) appears in a Test
- every count's denominator is written in the Today cell
- every line with several results, short term and long term, labels them (a), (b), so a Serves line points at one
- on a rewrite after the owner's answer, every spec from their earlier words is still in a Test, or listed under What changed as dropped with their words for why
- a reference adopted as a format lists its media sources and its audience; each the build can't make from a prompt is a dependency or a question; each segment's data exists for every counted client, or that client's version is a question
- an owner's noun that can mean two scopes ("monthly update", "my clients") is a batched question, not a guess
