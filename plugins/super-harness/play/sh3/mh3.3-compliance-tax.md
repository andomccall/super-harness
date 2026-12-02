# SH3 mh3.3 Compliance and tax

Serves: both lines of `objective.md`. Short term: no penalty or lapsed license costs the
90 days. Long term: year end and every annual return close on time while the company grows
toward the 12 month line.
Runs in: every mode with SH3: a daily read of the calendar, worked monthly at the MIC. Entry:
`<run>/sh3/compliance-calendar.md` (SH3 mh1.3) and the trigger in [triggers.md](triggers.md).
Agent: writer `operator` · checkers `compliance` (rules, deadlines), `ledger` (amounts)
Skills: `small-business:tax-prep`, `small-business:tax-season-organizer`,
`operations:compliance-tracking` (each unverified until SH3 mh1.0f)
STOP: none; gate: filings and tax payments, made by the owner or whoever files for them

## Input
- `<run>/sh3/compliance-calendar.md`, `compliance-map.md`
- the month's close and payroll prep (SH3 mh3.1, mh3.2a)

## Do
- SH3 mh3.3a Read the calendar daily. Open a reminder to the row's owner at 30 and 7 days.
- SH3 mh3.3b For everything due in the next 60 days, prepare the filing, deposit or renewal
  packet, gather the documents by path, and name who files it.
- SH3 mh3.3c Alert the owner at once when a deadline inside 7 days has no packet.
- SH3 mh3.3d At the January MIC: W-2s and 1099s by Jan 31, then the annual returns calendar.
  Alert the owner on Jan 10 if the packets aren't drafted.
- SH3 mh3.3e Add every new obligation the month surfaced (a new hire's state, a new license, a
  renewal notice) to the map and the calendar, with an owner.

## Output
- `<run>/sh3/months/YYYY-MM.md` § Compliance: what's due in 60 days, each packet's state, who
  files it
- `<run>/sh3/compliance-calendar.md` updated
- packets in the run folder, amounts cited by source, waiting on the filing gate

## Exit
- `compliance` rejects a filing or deposit inside 60 days with no packet, a deadline with no
  owner, a new obligation not on the calendar, and a filing marked made with no owner's yes
- `ledger` rejects a packet amount that doesn't tie to the close or the register
