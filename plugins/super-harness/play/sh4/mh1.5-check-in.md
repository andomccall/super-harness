# SH4 mh1.5 The monthly check-in

Serves: both lines of `objective.md`. Short term: the client hears each month where the 90 day
line stands and what's still open, so nothing slips unseen. Long term: the 12 month line is read
from its source every month, not at the end.
Runs in: every run, every month from the day delivery starts ([README](README.md) § Who gets it); with
SH3, on the monthly meeting date. "The client" is whoever the work is for: with no outside client the
note goes to the owner. Entry: something live or being delivered.
Agent: writer `marketer` · checkers `critic`, `ledger` (every number), `compliance` (the words, rule 47)
Skills: none
STOP: none; gate: the note goes out only on the owner's send

## Input
- `run.md` (§ Step log, live dates, § Open questions), `objective.md`, `plan.md`
- `trueup.md` with this month's true-up, once a PR has merged; `requests.md`; the build queue's `live` marks
- last month's file in `<run>/sh4/months/`

## Where each line comes from

| Case | Delivered | Open, with its next date |
|---|---|---|
| Software | items whose live date is this month (`run.md`, or the queue's `live` mark) and that are `done` in `trueup.md` | `trueup.md` § Outstanding, dated from `plan.md` |
| No software | steps closed this month in `run.md` § Step log, in client words | the next undone line in `plan.md`, else the owner names it |
| Everything delivered already | as its row above, plus requests answered this month (`requests.md`); none: "nothing new this month" | § Outstanding or open requests; none: "nothing open" |
| Nothing live yet | steps closed this month, in client words | the next undone line and date in `plan.md`, else the owner names it |

## Do
- SH4 mh1.5a Pick the case. A client with software and other work uses both rows.
- SH4 mh1.5b Write what was delivered this month, from the table.
- SH4 mh1.5c Write what's open, each with its next date. An open item with no date, or a date
  that's past, gets one from the owner before the note sends.
- SH4 mh1.5d Read each `objective.md` line that day from its named source and write where it stands.
  With no agreed objective, leave this out.
- SH4 mh1.5e Ask one question: the top `open` row in `run.md` § Open questions with Who `client` (a run still on the old list: the top item only the client can answer) and no
  open parent in its If cell, else none. Never an internal item. With no agreed objective, the question is agreeing one ([UH0.2](../uh/uh0.2-objective.md)).
- SH4 mh1.5f In the first month, the one question is any read access the goal or the bills need.
  Until it's granted, the client reads the firm the number. Agreeing an objective (mh1.5e) comes before it.
- SH4 mh1.5g Keep it under 200 words, with no price, new build, score, leak or security finding.
- SH4 mh1.5h Hand the draft to the owner. After the send, `marketer` logs the date and any
  reply in the month's file, since the lock refuses the lead that file; a new ask in the reply gets a row in `requests.md` ([FB8](../uh/feedback-loop.md)).
- SH4 mh1.5i Each quarter, tell the owner in chat, never in the note, when the objective's 12 month
  date is within 90 days, so it's refreshed at UH0.2 in time.

## Output
- `<run>/sh4/months/YYYY-MM.md`: the note, the source of each line, the send date, the reply, and
  in a quarter month the date mh1.5i was told to the owner

## Exit
- every delivered line names its live date or closed step; with software, each is `done` in `trueup.md`
- every open line has a date that isn't past
- every number was read that day from the source `objective.md` names (`ledger`), or says the client read it
- one question or none, and only the client can answer it
- under 200 words, with no price, new build, score, leak or security finding
- `compliance` passed the words
- the note isn't marked sent without the owner's send logged
