# SH3 Stack security

Serves: both lines of `objective.md`. Short term: no lost login, departed employee or missing
backup stops the work the 90 day line needs. Long term: the company's data survives people
leaving, tools changing and someone getting hacked.
Runs in: every mode with SH3, at SH3 mh1.3f, and re-checked each quarter at SH3 mh4.1g. Entry:
the stack map (UH0.5) and the logins in `org-map.md` (SH3 mh1.1c).
Agent: writer `operator` · checkers `compliance` (regulated data), `critic`
Skills: none
STOP: none; gates: every access grant or removal, any change to a security setting

The whole stack, every tool the company runs on. SH1 mh4.2 covers the software a build ships;
this covers everything else.

## Input
- the stack map, `org-map.md`, `governance.md` once written, the client's admin consoles read only

## Do
- SH3 ss1 For every login in `org-map.md` (SH3 mh1.1c; `governance.md` mh2.1e once written), write whether two-factor sign-in is on for every user and whether the company owns the account. The admin owner is read from there, never written here.
- SH3 ss2 Write where shared passwords live today; the fix is one password manager the company owns.
- SH3 ss3 Write the backup for every system of record (the books, the CRM, files, email): what's backed up, how often, where, and the last time a restore was tested.
- SH3 ss4 Write the offboarding list: every tool, in order, a leaver loses access to on their last day, so SH3 mh3.2's exits run from it.
- SH3 ss5 Mark regulated data (health, payments, HR, kids) and where it lives, for `compliance`.
- SH3 ss6 Each quarter at SH3 mh4.1g, re-check ss1 to ss4 and list what changed.

## Output
- `<run>/sh3/stack-security.md`: per login the two-factor and account owner, its admin owner linked from `org-map.md`;
  the password manager; the backups and last restore test; the offboarding list; regulated data

## Exit
- every login has a two-factor yes or no and a company or person owner, and its admin owner is linked from `org-map.md` or `governance.md`
- the password store is named
- every system of record has a backup and a restore test date, or `[no backup]` flagged first in the file
- the offboarding list covers every tool on the stack map
- `compliance` passed the regulated data lines
- no access or setting was changed by the agent
