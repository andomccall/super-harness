# SH3 Stack security

Serves: both lines of `objective.md`. Short term: no lost login, departed employee or missing
backup stops the work the 90 day line needs. Long term: the company's data survives people
leaving, tools changing and someone getting hacked.
Runs in: every mode with SH3, at SH3 mh1.3f, and re-checked each quarter at SH3 mh4.1g; and each quarter on
our own stack ([SH4](../sh4/README.md) mh2.2). Entry: the stack map (UH0.5) and the logins in `org-map.md` (SH3 mh1.1c);
for our own stack with neither, none: its first pass lists its tools, logins and admin owners at the top of the Output, names only, and every line below reads from that list.
Agent: writer `operator` · checkers `compliance` (regulated data), `critic`
Skills: none
STOP: none; gates: every access grant or removal, any change to a security setting

The whole stack, every tool the company runs on. SH1 mh4.2 covers the software a build ships;
this covers everything else. CIS numbers read as in [mh4.2](../sh1/mh4.2-security-sweep.md).

## Input
- the stack map, `org-map.md`, `governance.md` once written, the client's admin consoles read only

## Do
- SH3 ss1 For every login in `org-map.md` (SH3 mh1.1c; `governance.md` mh2.1e once written), write whether two-factor sign-in is on for every user and whether the company owns the account. The admin owner is read from there, never written here. (CIS 5.1, 6.3, 6.5 G1)
- SH3 ss2 Write where shared passwords live today; the fix is one password manager the company owns. (CIS near 5.2 G1)
- SH3 ss3 Write the backup for every system of record (the books, the CRM, files, email): what's backed up, how often, where, and the last time a restore was tested. (CIS 11.2 G1; near 11.1 G1, 11.5 G2)
- SH3 ss4 Write the offboarding list: every tool, in order, a leaver loses access to on their last day, so SH3 mh3.2's exits run from it. (CIS 6.2 G1)
- SH3 ss5 Mark regulated data (health, payments, HR, kids) and where it lives, for `compliance`. (CIS 3.2 G1)
- SH3 ss6 Each quarter at SH3 mh4.1g, re-check ss1 to ss4 and ss7 to ss8 and list what changed.
- SH3 ss7 List every computer the company works on: its owner, disk encryption, screen lock, automatic updates for the system, browser and apps, and virus protection that updates itself, each on or off. (CIS 1.1, 3.6, 4.3, 7.3, 7.4, 9.1, 10.1, 10.2 G1)
- SH3 ss8 Write the one page every person with a login reads, with the date each read it: spotting a fake message, passwords and two-step, handling customer data, and who to call from `incident-plan.md` (SH1 mh4.2k3, or [its template](../templates/incident-plan.md)). (CIS 14.2, 14.3, 14.4, 14.6 G1)

## Output
- `<run>/sh3/stack-security.md`: per login the two-factor and account owner, its admin owner linked from `org-map.md`;
  the password manager; the backups and last restore test; the offboarding list; regulated data; the computers; the one page and who read it

## Exit
- every login has a two-factor yes or no and a company or person owner, and its admin owner is linked from `org-map.md` or `governance.md`
- the password store is named
- every system of record has a backup and a restore test date, or `[no backup]` flagged first in the file
- the offboarding list covers every tool on the stack map
- `compliance` passed the regulated data lines
- every computer has an owner and its four answers (encryption, lock, updates, virus protection); everyone with a login has a read date or is listed as owed
- no access or setting was changed by the agent
