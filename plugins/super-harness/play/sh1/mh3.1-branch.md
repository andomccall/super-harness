# SH1 mh3.1 Branch (stage 1/4)

Serves: the short term line in `objective.md`. Builds the epic that moves the 90 day line first, on a side branch,
written by one agent and checked by another against its canvas version (the frozen one, the mh2.1a0 one on a Pilot push, or the mh2.1a0s one for a small change).
Runs in: every mode with SH1, both lanes ([lanes](../lanes.md)). Entry: [the go](../glossary.md): the mh1.3 and mh2.4 STOPs closed
(Full ring; as support, its `requests.md` line and mh2.4), or mh2.1a0d done and checked by `critic` (Pilot push), or mh2.1a0s done with its visual check passed, `critic` when it added a control, and on someone else's app the owner's dated yes to the new version (a small change). No code before its canvas version.
Agent: writer `build` (`db` for schema, RLS and seeds) · checker `review`
Skills: `work` (firms with a work queue; a run without one skips it and says so in the Step log)
STOP: the gates, if this step hits one ([gates](../gates.md))

## Input
- `scope.md` (epics in order), `verbs.md`, `design.md` (the canvas version this item builds to, speed budget),
  `people-access.md` (matrix), the client repo's own CLAUDE.md and rules

## Do
- mh3.1a1 Take the next epic in `scope.md` order, passing over one that waits on the owner's sheet (UH0.6j) or an outside account (mh3.1a9). Never two writers on one surface.
- mh3.1a2 Claim the paths the epic owns before touching code.
- mh3.1a3 Cut a side branch (a worktree when another session is in the repo). Never main. Several features handed over together share one feature branch, one commit per feature, and one PR at mh3.2 ([rule 44](../rules.md)).
- mh3.1a4 Check the git identity before the first commit: the author email matches the account Vercel builds for.
- mh3.1a5 Build every screen to its canvas version and every in scope verb in `verbs.md`. Every list uses the shared table; a page never styles its own rows. The shared table is the build's one table component, made first.
- mh3.1a6 Write schema, row level security and seeds through `db`, as migration files in `supabase/migrations` on the branch, in the same PR as the code that needs them; never clicked in the Supabase dashboard and never applied to a live database ([rule 45](../rules.md)).
- mh3.1a7 Enforce every cell of the role by route matrix in the database, not only on screen.
- mh3.1a8 Seed from the client's real data shape, at the real counts, never mockups.
- mh3.1a9 Wire no outside service until its account, its key and, when it bills, its named spend cap exist and one real call has worked; its epic waits ([rule 6](../rules.md)).
- mh3.1b1 Hand the branch to `review`, which didn't write it, to check against the canvas version and `verbs.md`.
- mh3.1b2 Fix every `review` finding on the branch before mh3.2.

## Output
- the branch, its name and epic in `run.md`; `review`'s findings and fixes in the PR body draft

## Exit
- the branch isn't main and its commits carry the right author email
- every screen in the epic matches a screen on its canvas version
- every in scope verb for the epic has working code or a logged gap
- every schema change in the branch is a file in `supabase/migrations`, and none was applied to a live database
- a batch of features is one branch with one commit per feature
- `review` signed off with no open finding
