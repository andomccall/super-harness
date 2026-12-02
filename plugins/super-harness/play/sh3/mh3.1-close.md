# SH3 mh3.1 Close

Serves: both lines of `objective.md`. Short term: each MIC reads the 90 day line from a
month that's closed and ties to the bank. Long term: twelve closed months show whether the year
target is on pace, and a cash problem shows up 13 weeks early, not on the day.
Runs in: every mode with SH3, every month from the first MIC (SH3 mh2.1b). Entry: the trigger
in [triggers.md](triggers.md) (business day 2 after month end).
Agent: writer `operator` · checker `ledger`
Skills: `small-business:close-month`, `small-business:month-end-prep`,
`small-business:ap-processor`, `small-business:invoice-chase`,
`small-business:cash-flow-snapshot` (each unverified until SH3 mh1.0f)
STOP: none; gates: payments and anything sent ([README.md](README.md#sh3s-gates))

## Input
- the month's books, bank statements and bills, by path in the client's storage or `sources/`
- `<run>/sh3/okrs.md` budget and channel goals once approved; `money-map.md` until then

## Do
- SH3 mh3.1a Close the month just ended: books against bank, receivables aged, bills coded and
  matched.
- SH3 mh3.1b Compare actuals against the budget and the month against the year's target and
  each channel goal. Until SH3 mh2.4 is approved, compare against the trailing 3 months and the
  same month last year, and write which baseline was used.
- SH3 mh3.1c Update the rolling 13-week cash forecast in the client's storage from the closed
  cash. The month's file carries runway in weeks and the lowest week, never the balance.
- SH3 mh3.1d Stage bills for the owner and draft collection notes. Nothing is paid or sent by
  `operator`.
- SH3 mh3.1e A missed month: close it with the next one and log the gap for SH3 mh4.2.

## Output
- `<run>/sh3/months/YYYY-MM.md` § Close: the tie-out, actuals against plan or baseline, runway,
  the staged bills and drafted notes, each waiting on its gate

## Exit
- `ledger` rejects a close that doesn't tie (books to bank, AR and AP aging to the ledger),
  actuals that don't match the books, a forecast that doesn't start from the closed cash, a
  comparison with no baseline named, and a sensitive value in the file
  ([data-handling.md](data-handling.md))
- a payment or a note marked sent with no owner's yes on record
