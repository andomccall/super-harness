# SH4 mh4.3 The monthly check-in

Serves: both lines of `objective.md`. Short term: the client hears each month where the 90 day
line stands and what's still open, so nothing slips unseen. Long term: the 12 month line is read
from its source every month, not at the end.
Runs in: every signed client, every month from signing; with SH3, on the monthly meeting date.
Entry: the signed contract, or the owner's dated line on rate and term ([UH0.8b](../uh/uh0.8-resume.md)).
Agent: writer `marketer` · checkers `critic`, `ledger` (every number), `compliance` (the words, rule 47)
Skills: none
STOP: none; gate: the note goes out only on the owner's send

## Input
- `run.md` (§ Step log, live dates, § Open questions), `objective.md`, `plan.md`, the contract § 2, § 4b and § 6
- `trueup.md` with this month's true-up, once a PR has merged; `requests.md`; the build queue's `live` marks
- last month's file in `<run>/sh4/months/`

## Where each line comes from

| Case | Delivered | Open, with its next date |
|---|---|---|
| Software | items whose live date is this month (`run.md`, or the queue's `live` mark) and that are `done` in `trueup.md` | `trueup.md` § Outstanding, dated from `plan.md` |
| No software | steps closed this month in `run.md` § Step log, in client words | the next undone line in `plan.md`, else contract § 2 and § 6 |
| Everything delivered already | as its row above, plus requests answered this month (`requests.md`); none: "nothing new this month" | § Outstanding or open requests; none: "nothing open" |
| Nothing live yet | steps closed this month, in client words | the next undone line and date in `plan.md`, else contract § 2 and § 6 |

## Do
- SH4 mh4.3a Pick the case. A client with software and other work uses both rows.
- SH4 mh4.3b Write what was delivered this month, from the table.
- SH4 mh4.3c Write what's open, each with its next date. An open item with no date, or a date
  that's past, gets one from the owner before the note sends.
- SH4 mh4.3d Read each `objective.md` line that day from its named source and write where it stands.
  With no agreed objective, leave this out.
- SH4 mh4.3e Ask one question: the top item in `run.md` § Open questions that only the client can
  answer, else none. Never an internal item. With no agreed objective, the question is agreeing one ([UH0.2](../uh/uh0.2-objective.md)).
- SH4 mh4.3f In the first month, the one question is any read access the goal or the bills need.
  Until it's granted, the client reads the firm the number.
- SH4 mh4.3g The month the client rolls to monthly, say so in one line.
- SH4 mh4.3h Keep it under 200 words, with no price, new build, score, leak or security finding.
- SH4 mh4.3i Hand the draft to the owner. Log the send date and any reply in the month's file; a
  new ask in the reply gets a row in `requests.md` ([FB8](../uh/feedback-loop.md)).
- SH4 mh4.3j Each quarter, tell the owner in chat, never in the note: has the headcount crossed a
  price band ([SH1 mh1.3b2](../sh1/mh1.3-proposal.md)), and is the 12 month date within 90 days?

## Output
- `<run>/sh4/months/YYYY-MM.md`: the note, the source of each line, the send date, the reply, and
  in a quarter month the date mh4.3j was told to the owner

## Exit
- every delivered line names its live date or closed step; with software, each is `done` in `trueup.md`
- every open line has a date that isn't past
- every number was read that day from the source `objective.md` names (`ledger`), or says the client read it
- one question or none, and only the client can answer it
- under 200 words, with no price, new build, score, leak or security finding
- the month the client rolls to monthly, the note says so
- `compliance` passed the words
- the note isn't marked sent without the owner's send logged
