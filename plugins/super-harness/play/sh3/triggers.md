# SH3 Triggers

Serves: both lines of `objective.md`. Short term: the close, payroll prep and every
filing land on their date without anyone remembering to start them. Long term: a 12 month
target is tracked at every MIC from numbers that arrived on time.
Runs in: every mode with SH3, from the month the MIC runs (SH3 mh2.1b). Entry: the host named
in the company's mod (SH3 mh1.0h; the mod is made at [UH0.1g](../uh/uh0.1-crm.md)).
Agent: writer `operator` · checker `critic` (every row has its four parts)
Skills: `schedule` or `loop` for the routine itself
STOP: none; starting a routine is a gate (the builder's yes, standing configuration)

## Input
- the mod's routine host: the machine and the account, named per client
- the pay calendar (addendum A6), `<run>/sh3/compliance-calendar.md` (SH3 mh1.3), the cadence
  (SH3 mh2.1)

## Do
- SH3 tr1 Give every recurring step a row: what fires it, who approved the routine, the rule
  for a missed run, and its stall alarm.
- SH3 tr2 Run each routine on the host the mod names for this client, under the account the mod
  names. No host named: no routine; the step runs by hand in a session on its date.
- SH3 tr3 Start a routine only on the builder's yes, logged in the mod with the date.
- SH3 tr4 Skip and log a bad record, cap retries at 3 identical failures, and keep a log with a
  running total.
- SH3 tr5 Text the firm owner and flag the run when a routine shows no progress for 45 minutes while
  running.

| Step | Fires | If a run is missed |
|---|---|---|
| SH3 mh3.1 Close | business day 2 after month end, for the month just ended | the next run closes both months; the gap goes on the SH3 mh4.2 log |
| SH3 mh3.2a Payroll prep | 3 business days before each pay date | flagged to the owner the same day; never run late without their yes |
| SH3 mh3.3 Compliance | a daily read of `<run>/sh3/compliance-calendar.md`; a reminder at 30 and 7 days before each deadline | a deadline inside 7 days with no packet alerts the owner at once |
| SH3 MIC page | the company's MIC date (SH3 mh2.1b) | written from what's closed; the MIC is never skipped for a missing number |
| SH3 mh4 | the week before the QCA | the QCA runs on the last three MIC pages |
| Year end | the January MIC: W-2s and 1099s by Jan 31, then the annual returns | alerts the owner on Jan 10 if packets aren't drafted |

## Output
- the mod's trigger table: each row above with its host, account, approver and start date

## Exit
- a row missing its trigger, approver, missed-run rule or stall alarm
- a routine running with no builder's yes on record, or on a host the mod doesn't name
- a routine with no running total in its log
