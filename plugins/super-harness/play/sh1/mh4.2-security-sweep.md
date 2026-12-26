# SH1 mh4.2 Security sweep

Serves: the long term line in `objective.md`. One leaked record or runaway bill ends trust faster than any feature
builds it; this proves the live app holds its keys, roles, data and spend.
Runs in: every mode with SH1; once more on a build that went live before 2.31.0, for the lines added then. Entry: mh4.1 done.
Agent: writer `build` (`db` for policies) · checker `review`, plus `compliance` when UH0.4e marked regulated data
Skills: `/security-review`
STOP: none (a key rotation, a live integration flip, removing someone's access or changing a security setting found here is a gate: [gates](../gates.md))

**CIS numbers** are safeguards in the CIS Controls v8.1 (the [CIS navigator](https://www.cisecurity.org/controls/cis-controls-navigator),
read 2026-12-25). G1 to G3 is the first group that asks for it; G1 is the small business baseline. "Near" means it covers part of
the line; "none" means CIS has no match. Say "mapped to the CIS Controls", never "certified" or "compliant". Numbers and our own words only: CIS's text is licensed.

**Blocks** marks a line that must pass before this step closes. Any other finding gets an owner and a date.

## Input
- the live app and its repo, `people-access.md` (role by route matrix), the spend inventory,
  the Vercel and Supabase projects; admin console readings the agent can't reach, taken by the lead

## Do: keys (mh4.2a)
- mh4.2a1 Run `/security-review` on the repo. (CIS 16.12 G3)
- mh4.2a2 **Blocks.** Search the repo and its history for key shaped strings; a key found in code is a rotation, handed to the builder as the exact command. (CIS near 16.12 G3)
- mh4.2a3 Check docs and the Build Hub name keys only, never values. (CIS none)
- mh4.2a4 **Blocks.** Search the JavaScript the live site sends a browser for the database's service key and every other secret; none is there. (CIS near 16.10 G2)
- mh4.2a5 List the hosting env vars by name: no secret under a public prefix (`NEXT_PUBLIC_`), every secret marked Sensitive. (CIS near 16.7 G2)
- mh4.2a6 Check the AI key is used on the server only, belongs to this build alone, and has its owner and cap in the spend table. (CIS near 5.5 G2)

## Do: permissions (mh4.2b)
- mh4.2b1 Fill the role by route matrix from the live app: sign in as each role, open every route, record see, edit or none. (CIS 6.8 G3, 3.3 G1)
- mh4.2b2 Call every API route with no session and with each role's session; record the status code. (CIS 16.10 G2, 3.3 G1)
- mh4.2b3 Every cell that differs from `people-access.md` is a bug fixed through mh3. (CIS near 7.7 G2)

## Do: row level access and files (mh4.2c)
- mh4.2c1 **Blocks.** Run the Supabase security advisors; every table with RLS off is a finding. (CIS 3.3 G1)
- mh4.2c2 **Blocks.** Query one client's rows as another client's user and confirm zero rows come back. (CIS 3.3 G1)
- mh4.2c3 **Blocks.** Query every table, view and function with the public key and no session; only what's meant to be public answers. (CIS 3.3 G1)
- mh4.2c4 **Blocks.** List the storage buckets and open one private file signed out; it's refused, and a public bucket holds only public files. (CIS 3.3 G1)

## Do: spend caps (mh4.2d)
- mh4.2d1 List every paid service the build wired, with its named cap. (CIS near 15.1 G1)
- mh4.2d2 Mark each cap "unverified" with its billing URL; setting it is the builder's click. (CIS none)
- mh4.2d3 Check every route that spends money on someone else's behalf has a rate limit. (CIS none)

## Do: regulated data (mh4.2e)
- mh4.2e1 When regulated data is marked, run `compliance` on the live fields, logs and fine print; log each finding and its fix. (CIS none)

## Do: data kept and restored (mh4.2f)
- mh4.2f1 Record the database and file backups: how often, how long kept, and the copy held outside the provider. (CIS 11.1, 11.2, 11.3, 11.4 G1)
- mh4.2f2 **Blocks.** Restore the newest backup into a scratch database, compare row counts with live, record the date and minutes taken, then delete the scratch copy. (CIS 11.5 G2)
- mh4.2f3 List each kind of personal data the app holds, how long it's kept, and prove one test person's delete removes it. (CIS 3.2, 3.4, 3.5 G1)

## Do: logins to the build's own accounts (mh4.2g)
- mh4.2g1 **Blocks.** Two-step sign-in is on for every admin of the code, hosting, database, domain, email and AI accounts. (CIS 6.3, 6.5 G1)
- mh4.2g2 List who can enter each account and as what; hand over the removal of anyone who left and any owner who needs less. (CIS 5.1, 5.3, 5.4, 6.2 G1)
- mh4.2g3 Remove default, demo and test logins from the live app; each shared password is unique and in the company's password manager. (CIS 4.7, 5.2 G1)

## Do: the site (mh4.2h)
- mh4.2h1 **Blocks on a known high or critical flaw.** Run the package manager's audit and check the framework and runtime are still supported. (CIS 16.5, 7.7 G2)
- mh4.2h2 Open every Preview and test address signed out: each asks for a sign-in or holds no real data. (CIS 16.8 G2)
- mh4.2h3 On the Preview, send each form and upload a script tag, a database fragment, a wrong type and an oversized file; each is refused or shown as plain text. (CIS 16.10 G2)
- mh4.2h4 Check sign-in, sign-up and public forms have a rate limit, and record the host's firewall and attack settings. (CIS near 13.10 G3)

## Do: the code (mh4.2i)
- mh4.2i1 Check the lockfile is committed, builds install from it, and alerts for flawed packages are on. (CIS 16.4, 16.5 G2)
- mh4.2i2 List every merge to `main` since the last sweep with no checker's verdict, and record whether the repo blocks a direct push. (CIS near 16.1 G2)
- mh4.2i3 Check each automation: outside actions pinned to a full commit, a read only token by default, no secrets for outside pull requests. (CIS near 16.5, 5.5 G2)

## Do: AI (mh4.2j)
- mh4.2j1 Plant an instruction in each kind of text the app's AI reads (a message, a file, a record), with test data: it doesn't act on it or reveal anything. (CIS near 16.10 G2)
- mh4.2j2 List the fields sent to the AI provider, and ask the AI as one role for another role's data: refused. (CIS 3.8 G2, 3.3 G1)
- mh4.2j3 Ask ten real questions, three it should refuse: log each wrong or unsafe answer, and check a person can be reached. (CIS none)
- mh4.2j4 List each AI coding tool, plugin and connector that reaches the repo or live data; hand over the removal of any nobody approved. (CIS 2.1, 2.3 G1)

## Do: ready to respond (mh4.2k)
- mh4.2k1 Record where each platform's logs are and how long they last, then trigger one test error and see the alert reach a person. (CIS 8.1, 8.2, 8.3 G1)
- mh4.2k2 Check the domain is in the client's account with auto renew and the transfer lock on, and SPF, DKIM and DMARC answer for its email. (CIS 9.5 G2; none for the domain)
- mh4.2k3 Fill `incident-plan.md` from [the template](../templates/incident-plan.md); the client names their contact and a backup. (CIS 17.1, 17.2, 17.3 G1, 17.4 G2)
- mh4.2k4 Run [the client mini's security check](../uh/client-mini.md) (ms1 to ms5); with SH3 in the mode, link [stack security](../sh3/stack-security.md).

## Output
- `security.md` in the run folder: every line above with its CIS number, pass, finding or "doesn't apply" and why; the role by route matrix as
  tested, the RLS results, the spend table, the `compliance` pass when any; at the top, the line [the Build Hub](build-hub.md) hub8a shows
- `incident-plan.md` in the run folder

## Exit
- `/security-review` has no open high finding, and every line marked Blocks passed
- every other finding has an owner and a date; every "doesn't apply" says why
- every matrix cell is tested and matches `people-access.md`; every API route returns the expected code with no session
- every paid service has a cap or "unverified" with its URL; every spending route has a rate limit
- the restore has a date, both row counts and the scratch copy's deletion
- `incident-plan.md` names the client's contact and backup, with no blank left
- regulated data: the `compliance` pass is recorded with every finding closed
- no access, setting or key was changed by the agent

Next: [the true-up](../uh/trueup.md) (TU0 to TU9), before mh4.3.
