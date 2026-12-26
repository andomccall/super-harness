# SH3 Buyer support

Serves: both lines of `objective.md`. Short term: a buyer with a problem gets an answer inside
a set time, so no 90 day sale turns into a refund or a bad review. Long term: what buyers ask
for becomes the next fix and the next build.
Runs in: every mode with SH3, mapped at SH3 mh1.1g and read every month at SH3 mh3.4e. Entry:
`org-map.md` (SH3 mh1.1); the stack map (UH0.5).
Agent: writer `operator` · checkers `critic`, `compliance` (the FAQ and saved replies, rule 47)
Skills: `small-business:ticket-deflector` (unverified until SH3 mh1.0f)
STOP: none; gates: anything sent to a buyer, publishing the FAQ, a new support tool's account

The client's help desk for its own buyers. The firm answering the client is
[FB8 and FB9](../uh/feedback-loop.md); this is the client supporting its customers.

## Input
- `org-map.md`, the stack map, the inboxes and numbers buyers write and call today, by export path

## Do
- SH3 bs1 List every way a buyer asks for help today (email, phone, text, chat, a form, social messages) and where each one lands.
- SH3 bs2 Route them to one queue in the client's CRM or help desk tool, each request with an owner and a status (new, answered, waiting on the buyer, solved).
- SH3 bs3 Set the response times: the first reply inside N business hours, solved inside N business days, by request type. A number the client sets; `[CLIENT: response times]` until they do.
- SH3 bs4 Write the answers to the ten questions buyers ask most, from the inboxes, as an FAQ page and saved replies in the client's voice.
- SH3 bs5 Write the escalation path: what goes to the owner the same day (a safety issue, a refund ask, a legal threat, a public complaint).
- SH3 bs6 Tag every request by cause, and send repeated causes to the SOP library (a process fix) or to `<run>/requests.md` ([FB8](../uh/feedback-loop.md), a product fix).
- SH3 bs7 Each month at SH3 mh3.4e: requests in, median first reply, share solved inside the target, the top three causes.

## Output
- `<run>/sh3/buyer-support.md`: the channels and the one queue, response times, the FAQ and
  saved replies, the escalation path, the cause tags, each month's numbers below

## Exit
- each month's numbers are written at SH3 mh3.4e
- nothing was sent or published by the agent
- every channel in bs1 lands in the one queue, with an owner
- response times are set by the client or marked `[CLIENT: response times]`
- the FAQ answers the ten most asked questions found in the inboxes, each with its source count
- the escalation path names who gets what the same day
- `critic` rejects a month's numbers with no cause tags, and a repeated cause with nowhere to go
