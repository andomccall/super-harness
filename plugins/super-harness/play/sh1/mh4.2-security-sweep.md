# SH1 mh4.2 Security sweep

Serves: the long term line in `objective.md`. One leaked record or runaway bill ends trust faster than any feature
builds it; this proves the live app holds its keys, roles, data and spend.
Runs in: every mode with SH1. Entry: mh4.1 done.
Agent: writer `build` (`db` for policies) · checker `review`, plus `compliance` when UH0.4e marked regulated data
Skills: `/security-review`
STOP: none (a key rotation or a live integration flip found here is a gate: [gates](../gates.md))

## Input
- the live app and its repo, `people-access.md` (role by route matrix), the spend inventory,
  the Vercel and Supabase projects

## Do: keys (mh4.2a)
- mh4.2a1 Run `/security-review` on the repo.
- mh4.2a2 Search the repo and its history for key shaped strings; a key found in code is a rotation, handed to the builder as the exact command.
- mh4.2a3 Check docs and the Build Hub name keys only, never values.

## Do: permissions (mh4.2b)
- mh4.2b1 Fill the role by route matrix from the live app: sign in as each role, open every route, record see, edit or none.
- mh4.2b2 Call every API route with no session and with each role's session; record the status code.
- mh4.2b3 Every cell that differs from `people-access.md` is a bug fixed through mh3.

## Do: row level access (mh4.2c)
- mh4.2c1 Run the Supabase security advisors; every table with RLS off is a finding.
- mh4.2c2 Query one client's rows as another client's user and confirm zero rows come back.

## Do: spend caps (mh4.2d)
- mh4.2d1 List every paid service the build wired, with its named cap.
- mh4.2d2 Mark each cap "unverified" with its billing URL; setting it is the builder's click.
- mh4.2d3 Check every route that spends money on someone else's behalf has a rate limit.

## Do: regulated data
- mh4.2e1 When regulated data is marked, run `compliance` on the live fields, logs and fine print; log each finding and its fix.

## Output
- `security.md` in the run folder: `/security-review` findings, the role by route matrix as
  tested, the RLS results, the spend table, the `compliance` pass when any

## Exit
- `/security-review` has no open high finding
- every matrix cell is tested and matches `people-access.md`
- every API route returns the expected code with no session
- no table has RLS off; the cross client query returns zero rows
- every paid service has a cap or "unverified" with its URL; every spending route has a rate limit
- regulated data: the `compliance` pass is recorded with every finding closed

Next: [the true-up](../uh/trueup.md) (TU1 to TU9), before mh4.3.
