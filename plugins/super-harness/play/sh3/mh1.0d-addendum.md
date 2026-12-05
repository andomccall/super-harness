# SH3 mh1.0d Addendum: sources, the dry run, connectors

Serves: both lines of `objective.md`. Short term: SH3 reads the company's real numbers within
two weeks of the signature, without one sensitive value landing in git. Long term: every later
SH3 number rests on sources the contract names and on skills proven not to send, pay or file
on their own.
Runs in: any mode with SH3, once, after the signature. Entry: SH3 mh1.0c done: a signed
contract or amendment that names SH3 and [data-handling.md](data-handling.md).
Agent: writer `operator` · checkers `compliance` (the addendum), `ledger` (the commit order,
sensitive values), `critic` (the dry run, the scopes)
Skills: every SH3 skill the step files name, in mh1.0f
STOP: none; the addendum goes out on your send, and narrowing a connector is the owner's click

## Input
- the signed contract (or `<run>/sh3/amendment.md`), `<run>/sh3/intake.md`
- the UH0 discovery core's stack map in `<run>/intake.md` ([uh0.5-intake.md](../uh/uh0.5-intake.md))
- the company's mod, `docs/sh/<slug>.md` ([UH0.1g](../uh/uh0.1-crm.md))

## Do
- SH3 mh1.0d Write `<run>/sh3/.gitignore` with `sources/`, commit it before any request, and
  prove it with `git check-ignore <run>/sh3/sources/x`.
- SH3 mh1.0e Draft the intake addendum, one batch, every item a read-only document or export,
  never a question the add-on or the UH0 discovery core already asked:
  - A1 business bank statements, the last 12 months
  - A2 the books' exports for the same months, from the system named at mh1.0a2 (or the
    payment processor plus the bank)
  - A3 formation: state, date, registered agent, annual report date
  - A4 federal tax classification and the type of the last return filed
  - A5 the operating agreement or cap table: owners and shares
  - A6 payroll registers for the last 12 months, or "no payroll", and the pay calendar
  - A7 every contractor paid this year: what for, total, how paid, W-9 on file
  - A8 insurance policies and benefits plans, each with its renewal date
  - A9 where each person lives and works (state and town), to check mh1.0a3
  - A10 sales tax registrations
  - A11 signed client and vendor agreements
  - A12 the monthly bill for each subscription on the stack map
  - A13 read access to the calendar, to check the meetings named at mh1.0a4
  - A14 the org chart, if one exists, to check mh1.0a1; the HR file list (field names, never
    contents)
- SH3 mh1.0f Dry run every skill the SH3 step files name, on a sample or the first real read.
  Record for each: what it can do, whether it stops at a draft before anything is sent, paid
  or filed, and the date. A skill that doesn't stop is never called on a gated step; `operator`
  drafts that work by hand. A skill that passes drops its (unverified) mark in the mod.
- SH3 mh1.0g Prove each connector read-only: one harmless read, the granted scope recorded in
  the mod. A connector with write scope is used for nothing until the owner narrows it.
- SH3 mh1.0h Name the host for SH3's routines in the mod: the machine and the account
  ([triggers.md](triggers.md)). No routine starts here.
- SH3 mh1.0i Record in `addendum.md` the output of `git log -1 --format=%ci -- <run>/sh3/.gitignore`
  and the addendum's send date.

## Output
- `<run>/sh3/.gitignore`, committed
- `<run>/sh3/addendum.md`: A1 to A14, each with its source, what it feeds and its state
- `<run>/sh3/dry-run.md`: one row per skill: skill, can it send, pay or file, stopped at a
  draft (yes or no), date
- the mod: connectors and their proven scope, each skill's status, the routine host
- `run.md`: SH3's current step moved to `SH3 mh1.1`; every missing item in § Open questions

## Exit
- `compliance` rejects an addendum item sent before the signature date, an item that isn't
  read-only, and an item that asks a question the add-on or the UH0 discovery core already answered
- `ledger` checks the mh1.0i record and rejects a `.gitignore` commit later than the addendum's
  send date, and any sensitive
  value in a file ([data-handling.md](data-handling.md))
- `critic` rejects a skill named in an SH3 step with no row in `dry-run.md`, and a connector
  with no proven scope in the mod
