# SH4 mh4.1 Results

Serves: both lines of `objective.md`. Short term: the quarter says whether the 90 day line was
met and held. Long term: each quarter tests whether the client stays, grows and refers on the
way to the 12 month line.
Runs in: every mode with SH4, every quarter from the live date and after each renewal (SH4
mh1.4e). Entry: the quarter's `months/` files (SH4 mh2.3, mh2.4).
Agent: writer `operator` · checker `ledger`
Skills: none
STOP: none

## Input
- `<run>/sh4/months/` for the quarter, `support-log.md`, and the quarter's `renewal-*.md`,
  `expansion-*.md`, `proof-*.md`, `next-build-*.md`; `objective.md`; the CRM record's dates, read only

## Do
- SH4 mh4.1a Write each objective line: met, missed by how much, or not yet countable and why.
- SH4 mh4.1b Write the support numbers: requests by type, median first reply against the target,
  late replies, repeats, fixes shipped.
- SH4 mh4.1c Write the retention numbers: renewed or not (with the date), candidates named, next
  runs opened, asks sent, case studies approved, referred buyers opened.
- SH4 mh4.1d Add one row to [scoreboard.md](scoreboard.md).

## Output
- `<run>/sh4/quarters/YYYY-QN.md` § Results; one row in [scoreboard.md](scoreboard.md)

## Exit
- every number ties to a monthly file, the support log, a dated SH4 file or the CRM (`ledger`)
- each objective line says met, missed by how much, or not countable and why
- the scoreboard row has every column filled or "[unknown]"
