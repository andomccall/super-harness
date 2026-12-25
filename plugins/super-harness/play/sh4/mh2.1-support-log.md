# SH4 mh2.1 Support log

Serves: both lines of `objective.md`. Short term: every request gets a reply inside the target
and the right lane, so a bug never sits behind a feature. Long term: the change requests pile
up in one place and become the next build's scope.
Runs in: every mode with SH4, each business day (SH4 mh1.4b). Entry: SH4 mh1.4 written (the
channel's trigger row).
Agent: writer `scout` · checker `critic`
Skills: `small-business:ticket-deflector` (when a question is one the docs answer)
STOP: none; gate: every reply reaches the client on the firm owner's send, or the named person's

## Input
- the channel from `<run>/sh4/handover.md`: in-app feedback requests ([feedback loop](../uh/feedback-loop.md)), the portal's call items, or the support inbox, which
  the main session reads and pastes into the log (`scout` has no mail connector)
- `handover.md` § Out of scope; [../lanes.md](../lanes.md)

## Do
- SH4 mh2.1a0 Each business day, read the liveness signals the company mod names and log a miss as a support row the same hour.
- SH4 mh2.1a Log each request the day it lands: date in, who asked, their words quoted short.
- SH4 mh2.1a2 Open each in-app request in the CRM the day it lands, which stamps it Viewed for the user; the drafted reply posts back to the app on the builder's send.
- SH4 mh2.1b Type each one: bug (what was delivered doesn't do what the frozen or as-built design
  shows), change (a new function, screen or integration), question, or out of scope.
- SH4 mh2.1c Take each bug's and change's lane from the portal's call item ([../lanes.md](../lanes.md));
  with no portal seat, set it by the type of change. Unsure: Full ring.
- SH4 mh2.1d Draft the first reply inside the target: what it is, its lane, when the client hears next.
- SH4 mh2.1e Answer a question the docs already cover with the answer and the link.
- SH4 mh2.1f Send every change row to SH4 mh3.2's candidate list; never fix it as support.
- SH4 mh2.1g Close each row with the date it was answered, fixed or moved, and how.

## Output
- `<run>/sh4/support-log.md`: one row per request

| In | Who | Words | Type | Lane | First reply | Closed | How |
|---|---|---|---|---|---|---|---|

## Exit
- every in-app request was opened (Viewed) the business day it landed
- every request has a type, and every bug and change a lane
- every first reply is dated; one past the target is marked late with the hours
- no change row is closed as fixed under support; each points to mh3.2
- no reply is marked sent without the sender's yes
