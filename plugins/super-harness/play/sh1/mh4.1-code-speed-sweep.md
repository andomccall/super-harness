# SH1 mh4.1 Code and speed sweep

Serves: the long term line in `objective.md`. Clears what slows the live app and the next build, so the 12 month line
isn't carried on dead code, drift and slow pages.
Runs in: every mode with SH1; and again each quarter after the build closes ([SH4](../sh4/README.md) § The quarter pass). Entry: mh3.4 done, `live-vs-design.md` exists.
Agent: writer `build` (`db` for indexes) · checker `review`
Skills: `speed-test` · `engineering:tech-debt`
STOP: none

## Input
- the live app and its repo, `live-vs-design.md`, `design.md` (as-built version, speed budget)

## Do: dead code (mh4.1a)
- mh4.1a1 Run `npx knip` on the repo source (not worktrees, `node_modules` or `.next`): unused files, exports and packages.
- mh4.1a2 Remove what it finds that nothing calls; keep a line for each kept on purpose.

## Do: drift (mh4.1b)
- mh4.1b1 Compare every live screen against the as-built canvas version (mh3.4c), from `live-vs-design.md`.
- mh4.1b2 Fix each drift, or log it as a change the client approved.

## Do: tech debt (mh4.1c)
- mh4.1c1 List the debt found while building, each with its cost if left (a slower page, a risky change); a test that passed only on re-run and a fallback that fires on every call are debt rows.
- mh4.1c2 Fix what's under a day; put the rest in the next mh1 as rows.

## Do: the speed sweep (mh4.1d)
- mh4.1d1 Record the before numbers with `speed-test` (Lighthouse, mobile) on the live domain for the main pages.
- mh4.1d2 Find the slowest queries with the Supabase performance advisors and `pg_stat_statements`.
- mh4.1d3 Fix the usual causes: images not sized or not in a modern format, unused code and packages, heavy parts loaded before they're needed, nothing cached, a slow query with no index, a query run once per row.
- mh4.1d4 Ship the fixes through mh3.1 to mh3.4.
- mh4.1d5 Record the after numbers on the live domain, same pages, same settings.

## Output
- `sweep.md` in the run folder: knip results and removals, drift fixed, debt list, the speed
  table (page, LCP, INP, CLS, slowest API, before and after); a quarter's goes in `<run>/sh4/quarters/YYYY-QN/`, never over this one

## Exit
- `knip` output is attached and every finding is removed or kept with a reason
- every drift row in `live-vs-design.md` is fixed or approved
- the speed table has before and after for every main page, both from the live domain
- every main page is inside the speed budget after, or the builder's logged reason
