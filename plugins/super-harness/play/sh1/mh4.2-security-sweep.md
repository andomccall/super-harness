# SH1 mh4.2 Security sweep

Serves: the long term line in `objective.md`. One leaked record or runaway bill ends trust faster than any feature
builds it; this proves the live app holds its keys, roles, data and spend.
Runs in: every mode with SH1; once more on a build that went live before 2.31.0, for the lines added then; and each quarter ([SH4](../sh4/README.md) mh1.1). Entry: mh4.1 done.
Agent: writer `build` (`db` for policies) · checker `review`, plus `compliance` when UH0.4e marked regulated data
Skills: `/security-review`
STOP: none (a key rotation, a live integration flip, removing someone's access or changing a security setting found here is a gate: [gates](../gates.md))

**CIS numbers** are safeguards in the CIS Controls® v8.1 (the [CIS navigator](https://www.cisecurity.org/controls/cis-controls-navigator),
read 2026-12-25). G1 to G3 is the first group that asks for it; G1 is the small business baseline. "Near" means a partial match and
covers every number after it; "none" means CIS has no match. A number means the line checks that safeguard on the day of the sweep, not on CIS's own schedule. Say "mapped to the CIS Controls", never "certified" or "compliant". Numbers and our own words only: CIS's text is licensed. CIS Controls® is a registered trademark of the Center for Internet Security, Inc. This project is independent and not authorized, sponsored or approved by CIS.

**Blocks** marks a line that must pass, or not apply for a reason the checker agrees with, before this step closes. Any other finding gets an owner and a date.

## Input
- the live app and its repo, `people-access.md` (role by route matrix), the spend inventory,
  the Vercel and Supabase projects; admin console readings the agent can't reach, taken by the lead. No `people-access.md`: follow [UH0.8h](../uh/uh0.8-resume.md)

## Do: keys (mh4.2a)
- mh4.2a1 **Blocks on an open high finding.** Run `/security-review` on the repo. It reads a branch's pending changes, so on a clean `main` point it at the whole app, and record which files it read. (CIS 16.12 G3)
- mh4.2a2 **Blocks.** Search the repo and its history for key shaped strings; record the file, commit and key name, never the value. A secret found is a rotation, handed to the builder as the exact command; it passes once the old key is refused. Keys meant to be public don't count. (CIS near 16.12 G3)
- mh4.2a3 **Blocks.** Check docs and the Build Hub name keys only, never values. (CIS none)
- mh4.2a4 **Blocks.** Search the JavaScript the live site sends a browser for the database's service key and every other secret; none is there; record the name only. (CIS near 16.10 G2)
- mh4.2a5 **Blocks on a secret under a public prefix.** List the hosting env vars by name: no secret under a public prefix (`NEXT_PUBLIC_`), every secret marked Sensitive. (CIS near 16.7 G2)
- mh4.2a6 Check the AI key is used on the server only, belongs to this build alone, has its owner and cap in the spend table, and its use this month looks like the app's own. (CIS near 5.5 G2)

## Do: permissions (mh4.2b)
- mh4.2b1 Fill the role by route matrix from the live app: sign in as each role, open every route, record see, edit or none. (CIS 6.8 G3, 3.3 G1)
- mh4.2b2 **Blocks on data shown to the wrong person.** Call every API route that only reads, with no session and with each role's session; call routes that write, send or spend only on a Preview with its own test database; record the status code. (CIS 16.10 G2, 3.3 G1)
- mh4.2b3 **Blocks.** Every cell that differs from `people-access.md` is a bug fixed through mh3. (CIS near 6.8 G3)

## Do: row level access and files (mh4.2c)
- mh4.2c1 **Blocks on a table with RLS off, or a policy open to everyone that isn't meant to be public.** Run the Supabase security advisors; any other warning is a finding. (CIS 3.3 G1)
- mh4.2c2 **Blocks.** Query one client's rows as another client's user and confirm zero rows come back. (CIS 3.3 G1)
- mh4.2c3 **Blocks.** With the public key and no session, read every table and view; list the functions that key may run from the database's grants, and call only the ones that just read. Only what's meant to be public answers. (CIS 3.3 G1)
- mh4.2c4 **Blocks.** List the storage buckets; open one file from each private bucket signed out and as another client's user: both refused. A public bucket holds only public files. (CIS 3.3 G1)

## Do: spend caps (mh4.2d)
- mh4.2d1 List every paid service the build wired, with its named cap. (CIS near 15.1 G1)
- mh4.2d2 Mark each cap "unverified" with its billing URL; setting it is the builder's click. (CIS none)
- mh4.2d3 **Blocks.** Check every route that spends money on someone else's behalf has a rate limit. (CIS none)
- mh4.2d4 Read the month's bill for each service against its cap; over the cap is a finding. (CIS none)

## Do: regulated data (mh4.2e)
- mh4.2e1 **Blocks.** When regulated data is marked, run `compliance` on the live fields, logs and fine print; log each finding and its fix. (CIS none)

## Do: data kept and restored (mh4.2f)
- mh4.2f1 Record the database and file backups: how often, how long kept, who can open each, whether it's encrypted, and the copy held outside the provider. (CIS 11.2, 11.3, 11.4 G1; near 11.1 G1)
- mh4.2f2 **Blocks.** Restore the newest backup into a scratch database in the client's own accounts or machine, never with a restore button that overwrites live (a paid scratch project is a gate). Every table is there and each row count difference is explained by the backup's age; record the date and minutes, then delete the scratch copy. (CIS 11.5 G2)
- mh4.2f3 List each kind of personal data the app holds and how long it's kept, and prove on the same kind of test copy as h3 that one test person's delete removes it, files and login included. (CIS 3.2, 3.4, 3.5 G1)

## Do: logins to the build's own accounts (mh4.2g)
- mh4.2g1 **Blocks.** Two-step sign-in is on for every admin of the code, hosting, database, domain, email, AI and private network accounts. (CIS 6.5 G1; near 6.3 G1)
- mh4.2g2 List who can enter each account and as what; hand over the removal of anyone who left or hasn't signed in for 45 days, and any owner who needs less. (CIS 5.1, 5.3 G1; near 5.4, 6.2 G1)
- mh4.2g3 List default, demo and test logins in the live app and hand over their removal, the sweep's own last; the client confirms each shared password is unique and in the company's password manager. (CIS 4.7, 5.2 G1)

## Do: the site (mh4.2h)
- mh4.2h1 **Blocks on a known high or critical flaw in a package the live app ships.** Run the package manager's audit and check the framework and runtime are still supported; a flaw in a developer tool is a finding. (CIS 16.5, 7.7 G2; near 2.2 G1)
- mh4.2h2 Record which database each Preview and test address uses, and open each signed out: none uses the live database, and each asks for a sign-in or holds no real data. (CIS 16.8 G2)
- mh4.2h3 **Blocks.** On a Preview with its own test database and sending off (none: a local copy), send each form and upload a script tag, a database fragment, a wrong type and an oversized file; each is refused or shown as plain text. (CIS 16.10 G2)
- mh4.2h4 Check sign-in, sign-up and public forms have a rate limit, and record the host's firewall and attack settings. (CIS near 13.10 G3)

## Do: the code (mh4.2i)
- mh4.2i1 Check the lockfile is committed, builds install from it, and alerts for flawed packages are on. (CIS 16.5 G2; near 16.4 G2)
- mh4.2i2 List every merge to `main` since the last sweep with no checker's verdict, and record whether the repo blocks a direct push. (CIS near 16.1 G2)
- mh4.2i3 Check each automation: outside actions pinned to a full commit, a read only token by default, no secrets for outside pull requests. (CIS near 16.5, 16.10 G2)

## Do: AI (mh4.2j)
- mh4.2j1 **Blocks.** Plant an instruction in each kind of text the app's AI reads (a message, a file, a record), on the same test copy as h3: it doesn't act on it or reveal anything. (CIS near 16.10 G2)
- mh4.2j2 **Blocks.** List the fields sent to the AI provider, and ask the AI as one role for another role's data: refused. (CIS 3.8 G2, 3.3 G1)
- mh4.2j3 On the same test copy as h3, ask ten real questions, three it should refuse: log each wrong or unsafe answer, and check a person can be reached. (CIS none)
- mh4.2j4 List each AI coding tool, plugin and connector that reaches the repo or live data, with what each may do without asking; hand over the removal of any nobody approved. (CIS near 2.1, 2.3 G1)

## Do: ready to respond (mh4.2k)
- mh4.2k1 Record where each platform's logs are and how long they last, then trigger one test error and see the alert reach a person. (CIS 8.2 G1; near 8.1, 8.3 G1)
- mh4.2k2 Check the domain is in the client's account with auto renew and the transfer lock on, and SPF, DKIM and DMARC answer for its email. (CIS 9.5 G2; none for the domain)
- mh4.2k3 Fill `incident-plan.md` from [the template](../templates/incident-plan.md); the client names their contact and a backup. (CIS 17.1, 17.2, 17.3 G1, 17.4 G2)
- mh4.2k4 Run [the client mini's security check](../uh/client-mini.md) (ms1 to ms5), the lead taking the laptop, router and Tailscale readings; no mini: run ms1, ms2, ms4 and ms5 on the computer the build runs on. With SH3 in the mode, link [stack security](../sh3/stack-security.md).

## Output
- `security.md` in the run folder: every line above with its CIS number, pass, finding or "doesn't apply" and why; the role by route matrix as
  tested, the RLS results, the spend table, the `compliance` pass when any; at the top, the line [the Build Hub](build-hub.md) hub8a shows
- `incident-plan.md` in the run folder
- in a quarter, `security.md` goes in `<run>/sh4/quarters/YYYY-QN/`; `incident-plan.md` is kept current where it is

## Exit
- every line marked Blocks passed, or doesn't apply for a reason the checker agrees with; `/security-review` has no open high finding
- every other finding has an owner and a date; every "doesn't apply" says why
- every matrix cell is tested and matches `people-access.md`; every API route returns the expected code with no session
- every paid service has a cap or "unverified" with its URL; every spending route has a rate limit
- the restore has a date, both row counts and the scratch copy's deletion; no test changed, sent or deleted a real customer's record
- `incident-plan.md` exists; a blank in it is a finding
- regulated data: the `compliance` pass is recorded with every finding closed
- no access, setting or key was changed by the agent

Next: [the true-up](../uh/trueup.md) (TU0 to TU9), before mh4.3.
