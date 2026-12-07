# SH3 mh1.1 Org map

Serves: both lines of `objective.md`. Short term: every action the 90 day line depends
on has a named owner, or a flag saying it doesn't. Long term: Governance (SH3 mh2.1) starts
from who actually does the work, so the 12 month target isn't carried by seats nobody holds.
Runs in: every mode with SH3. Entry: SH3 mh1.0 done; the addendum's A5, A9 and A14 answered or
marked open.
Agent: writer `operator` · checker `critic`
Skills: `operations:process-doc` (unverified until SH3 mh1.0f)
STOP: none (the owner confirms it with the baseline at SH3 mh1.4)

## Input
- `<run>/sh3/intake.md` (seats, reporting lines, the ladder); the UH0 discovery core's stack map
- `<run>/sh3/addendum.md` answers; files in `<run>/sh3/sources/` by path
- the company's mod

## Do
- SH3 mh1.1a List every person and every seat: role, who they report to, full time, part time
  or contractor, start date, and where they sit on the company's own ladder, or "none" if it
  has none. Pay is a field name only. AI agents are listed, and aren't seats.
- SH3 mh1.1b List every recurring action the business takes, with who owns it today and where
  that's evidenced. Write how each runs with `operations:process-doc` only once it passes the
  dry run; until then `operator` writes one line per action.
- SH3 mh1.1c List every document of record and every login on the stack map, with who owns it
  today.
- SH3 mh1.1d Flag every row with two owners or none, numbered F1, F2 and so on. The flag list
  feeds SH3 mh2.1 Governance.
- SH3 mh1.1e Mark anything inferred `(inferred)` and anything waiting on an answer
  `[source needed: ...]`. Never ask the owner a question the UH0 discovery core or the add-on already answered.
- SH3 mh1.1f Count it: people, seats, actions, documents, logins, and how many rows have exactly
  one owner.

- SH3 mh1.1g Map buyer support ([buyer support](buyer-support.md) bs1 to bs6).
## Output
- `<run>/sh3/buyer-support.md` (SH3 mh1.1g)
- `<run>/sh3/org-map.md`: seats, actions, documents, logins, the flag list, the count
- `run.md` § Open questions: one line per flag that needs the owner's answer, with a default

## Exit
- `buyer-support.md` passes its own Exit lines
- `critic` rejects a row with no source, an action with no owner that isn't flagged, a ladder
  position that isn't the company's own or "none", a question the UH0 discovery core or the add-on already
  answered, and a count that doesn't match the rows
- `ledger` rejects any pay value or other sensitive value in the file
  ([data-handling.md](data-handling.md))
