# SH4 mh1.2 Account map

Serves: both lines of `objective.md`. Short term: every live thing has an owner and a cap, so
nothing breaks or bills unseen in the first 90 days. Long term: the renewal and the next build
read one map instead of rediscovering the client.
Runs in: every mode with SH4. Entry: SH4 mh1.1 STOP closed.
Agent: writer `scout` (read only on every system) · checkers `critic`, `ledger` (running costs)
Skills: none
STOP: none; gate: an access ask reaches the client only on the firm owner's send

## Input
- `run.md`, the stack map in `intake.md` (UH0.5), `people-access.md` (SH1 mh1.1e) when it
  exists, the last `account.md` when there is one
- the client's live systems, read through access the client granted: the app, hosting,
  database, billing pages, the support channel

## Do
- SH4 mh1.2a List everything live for this client: each build, site, routine and harness, with
  its URL or host and the run that made it.
- SH4 mh1.2b Name each account behind it (code, hosting, database, keys, connectors) and whose
  name it's in. An account in the firm's name on a client build is a finding.
- SH4 mh1.2c Write the read access SH4 needs (billing, logs, usage, the support channel) and
  whether the client granted it. Draft one access ask for whatever's missing.
- SH4 mh1.2d List each running cost with its monthly figure from the billing page, its cap and
  the billing URL. A cost with no cap is a finding with the exact URL for the owner's click.
- SH4 mh1.2e Write each objective line's baseline and today's reading, from the system, never a doc.
- SH4 mh1.2f Write the people: the client's owner, who files requests, who has seats.

## Output
- `<run>/sh4/account.md`: § Live, § Accounts, § Access, § Running costs, § Objective today,
  § People, § Findings, § Access ask (the draft)

## Exit
- every live item has a URL or host, an owner and the run that made it
- every read SH4 makes later is in § Access as granted, or in the access ask
- every running cost ties to a billing page with its date read (`ledger`)
- every cost without a cap and every account in the wrong name is in § Findings
- each objective line's reading names the system it was read from
