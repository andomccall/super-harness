# SH4 mh1.4 Cadence

Serves: both lines of `objective.md`. Short term: requests get read the day they land and the
monthly read lands on its date. Long term: the renewal starts 60 days out, never the week the
term ends.
Runs in: every mode with SH4. Entry: SH4 mh1.3 written; `account.md` § Access shows read access
to the support channel.
Agent: writer `operator` · checker `critic` (every row has its five parts)
Skills: `schedule` (when the mod names a routine host)
STOP: none; gate: starting a routine is the builder's yes (standing configuration)

## Input
- `<run>/sh4/handover.md` (channel, term dates), `health.md`, `account.md` § Access; the mod's
  routine host; the SH3 trigger table when SH3 runs ([../sh3/triggers.md](../sh3/triggers.md))

## Do
- SH4 mh1.4a Write one row per recurring SH4 step: what fires it, the host and account, who
  approved it, the rule for a missed run, and its stall alarm.
- SH4 mh1.4b Fire mh2.1 each business day at 9am on the support channel, and mh2.2 the day a
  bug or Pilot push row is typed.
- SH4 mh1.4c Fire mh2.3 and mh2.4 on business day 3 of each month; when SH3 runs, fire mh2.4 on
  the MIC date.
- SH4 mh1.4d Fire mh3.1 at the later of today and the term end minus 60 days; a late fire is
  logged with the days lost.
- SH4 mh1.4e Fire mh4 the week after each quarter from the live date.
- SH4 mh1.4f Add the rows to the SH3 trigger table when SH3 runs, linking here.
- SH4 mh1.4g Start a routine only on the builder's yes; the main session logs it in the mod with the date.
- SH4 mh1.4h List each date for the firm owner's calendar when no host is named; the main session puts them
  there, and each step then runs by hand.
- SH4 mh1.4i Keep each routine to [SH3 tr4 and tr5](../sh3/triggers.md): skip and log, cap at 3
  identical failures, a running log, the 45 minute stall alarm.

## Output
- `<run>/sh4/cadence.md`: the trigger table below, or a link to the SH3 rows
- by the main session: the mod's routine line (approver, date); the calendar entries when no host is named

| Step | Fires | Host and account | Approved by | If missed | Stall alarm |
|---|---|---|---|---|---|

## Exit
- every mh2, mh3.1 and mh4 step has a row with all five parts filled
- the mh3.1 date is the later of today and 60 days before the term end in `handover.md`
- no routine shows a start date without the builder's logged yes in the mod
- with no host, every date is on the calendar
