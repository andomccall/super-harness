# SH1 mh1.1f Replacement and migration (old 1.1f and 1.1g)

Serves: both lines in `objective.md`. A "turn the old system off" line (like "drop Sunbase and
run 100% on our build") only lands if everything in use is rebuilt and every record moves; this
lists both ([rule 17](../rules.md)).
Runs in: every mode with SH1, inside UH0 discovery as SH1's add-on, when the stack map has a "replace"
verdict. Entry: UH0.6 done; the inventory waits for the UH0.5q export and shadow notes. A spreadsheet being
replaced: the file and its edit history are the export, with no shadow access; mh1.1f runs the day it's shared.
Agent: writer `scout` · checker `critic`, and `ledger` on the migration costs
Skills: `discovery` (phases 3 and 4)
STOP: none (only the owner cuts a row, by name, inside this step)

## Input
- `intake.md` (stack map, data counts), `interview.md` (counts, people), `access-asks.md`, the
  audit log export and shadow notes in `discovery/03-raw/` (git ignored), access to the old system

## Do: the replacement inventory (mh1.1f)
- mh1.1f1 Build the list from the old system itself: its admin settings and module list, its navigation, the vendor's feature list for the plan they pay for, the export, the usage or audit log. Never from memory or from what people call core.
- mh1.1f2 Write one row for every module, screen, field, report, automation (reminders, approvals, scheduled emails), notification, template, workflow, permission, integration (payroll, e-sign, accounting, calendars), mobile app and compliance duty.
- mh1.1f3 Read the export and the shadow notes per row: heavy use (keep), near zero use (clutter), friction (rage clicks, dead ends, moves to a spreadsheet or paper: kill).
- mh1.1f4 Log every workaround seen, with the role and the row it routes around.
- mh1.1f5 Mark each row in use or not, from the usage evidence: last used, how often, by whom. Name who relies on it.
- mh1.1f6 Bucket every in-use row: Non-negotiable (work gets done through it), Shadow add (clutter), Deductive (makes the company worse).
- mh1.1f7 Give each row a verdict: Rebuild (the default for anything in use, whatever its bucket), Replace differently (say how), or Cut. Shadow add and Deductive are recommendations only.
- mh1.1f8 Cut a row only when the owner cuts it by name; record their name and the date.
- mh1.1f9 Add a Rebuild row for every existing site form: on swap day it lands in the new CRM with an owner.
- mh1.1f10 Write the swap rule: the old system turns off only when every Rebuild row passes in the live app.
- mh1.1f11 Write rows, buckets, verdicts and workarounds to `discovery/engagement.json`.

## Do: the migration (mh1.1g)
- mh1.1g1 List what gets exported: records per object, files, GB, from the counts in `interview.md`.
- mh1.1g2 Name how: API, CSV export or scrape; and the source's rate limits.
- mh1.1g3 Name the exporter and importer to build, and the time per full run.
- mh1.1g4 Price data and storage both ways, per month and one time.
- mh1.1g5 Plan the build and its tests at the real volume, never a sample.
- mh1.1g6 Plan one rehearsal on a copy, with a date, before the swap.
- mh1.1g7 Date the full swap day.
- mh1.1g8 Give every import job the long job rules ([rule 8](../rules.md)): skip and log, stop at 3 identical failures, a running total.

## Output
- `replacement.md` (the inventory), `migration.md` and `discovery/engagement.json` in the run folder

## Exit
- every row cites its usage source; no row says "probably"
- every in-use row has a bucket; every workaround names its role and row
- no Cut row without the owner's name and a date; no row cut on its bucket alone
- every site form has a Rebuild row with an owner
- `engagement.json` matches `replacement.md` row for row
- the migration counts match `interview.md`
- `ledger` ties every migration cost to its source
- the rehearsal and the swap day each have a date that mh1.2 copies into `plan.md`
