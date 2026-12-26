# SH3 Data handling

Serves: both lines of `objective.md`, by keeping them safe to pursue. Short term: the
owner hands over bank, payroll and HR exports without a single sensitive value landing in git.
Long term: at the end of the engagement, every grant is listed and revoked and nothing of
theirs is left behind.
Runs in: every mode with SH3, from SH3 mh1.0d ([addendum](mh1.0d-addendum.md)) to the
engagement's end. Entry: the owner's dated yes to this file (SH3 mh1.0c1).
Agent: writer `operator` · checkers `ledger` (every file and commit), `compliance`
(the setup, HR records)
Skills: none
STOP: none (narrowing or revoking a connector is the owner's or their admin's click)

## Input
- `run.md` (that yes), `<run>/sh3/addendum.md`, the company's mod ([UH0.1g](../uh/uh0.1-crm.md))

## Do
- SH3 dh1 Keep sources in storage the client owns: their Drive, their accounting system, their
  payroll provider.
- SH3 dh2 Put any copy that has to sit on disk to be read in `<run>/sh3/sources/`, ignored by
  `<run>/sh3/.gitignore`, which is committed before the first export is asked for. `<run>/sh3/`
  moves into the client's repo only when that repo is private and every collaborator is the owner's
  own people; else it stays in `docs/clients/<slug>/sh3/` while the rest of the run moves.
- SH3 dh3 Cite a source by path and date in every file `operator` writes. Never copy it.
- SH3 dh4 Write aggregates only: totals, counts, ratios, bands by label. These are field names
  only, never values: one person's pay, SSN, date of birth, home address, bank, account,
  routing or card numbers, any credential, key or password.
- SH3 dh5 Money facts in git are revenue, costs, burn and document totals, each with its source
  path. Never a bank balance, an account number or one person's pay: cash shows as runway in
  weeks, and the 13-week forecast itself sits in the client's storage.
- SH3 dh6 Keep I-9s, tax forms and HR files in the client's HR storage. The run folder lists
  that they exist and their dates, nothing more.
- SH3 dh7 Prove every connector read-only at SH3 mh1.0g before it's used.
- SH3 dh8 At the engagement's end, list every connector and access grant for the owner or their
  admin to revoke, and delete `sources/` from disk on the owner's yes.

## Output
- `<run>/sh3/.gitignore` with `sources/`
- the mod's data handling section: storage locations, connectors and their proven scope

## Exit
- `ledger` rejects any file that carries a dh4 value, any commit that contains a `sources/`
  path, and any number with no source path and date
- `compliance` rejects an HR record, I-9 or tax form copied into the run folder
- at the end, every grant from the mod appears on the revoke list
