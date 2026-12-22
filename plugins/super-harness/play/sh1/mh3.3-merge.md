# SH1 mh3.3 Merge (stage 3/4)

Serves: both lines in `objective.md`. Lands only what was seen working and inside the speed budget, so every
release moves the 90 day line without slowing what's already live.
Runs in: every mode with SH1. Entry: mh3.2 done, the Preview answers (or the PR touches no page; [efficiency.md](../efficiency.md)).
Agent: writer `build` · checker `review` plus `/code-review`
Skills: `speed-test` · `work` (firms with a work queue; a run without one skips it and says so in the Step log)
STOP: the gates, if this step hits one ([gates](../gates.md)). Merging itself is normal work
([gates](../gates.md)).

## Input
- the PR and its Preview URL, `design.md` (its canvas version, frozen or the mh2.1a0 one; speed budget), `verbs.md`

## Do: verify (mh3.3a)
- mh3.3a1 Drive the Preview in a browser at 1280 and 375: every screen and verb in the epic.
- mh3.3a2 Write what you saw, per screen. "It builds" isn't verification ([rule 7](../rules.md)).
- mh3.3a3 Run the row check on every touched page at 1280 and 375; ship only on "ok" ([design rules](../design-rules.md)).
- mh3.3a4 A view behind a login you can't reach is a top line blocker with the one step the firm owner takes to check it.

## Do: the speed test (mh3.3b), a review gate
- mh3.3b1 Run `speed-test` (Lighthouse, mobile settings) on the Preview for every page the PR touches.
- mh3.3b2 Run it on the same pages on main for the comparison.
- mh3.3b3 Block the merge for a page over the speed budget or more than 10 percent slower than main.
- mh3.3b4 Unblock only by a fix, or by the builder's logged reason in the PR.
- mh3.3b5 Paste the numbers (LCP, INP, CLS, the slowest API call) in the PR.

## Do: the checkers (mh3.3c)
- mh3.3c1 Run `/code-review` on the PR and fix every finding it marks a bug.
- mh3.3c2 Have `review` sign off: correctness, regressions, no client's data leaking to another.

## Do: the merge (mh3.3d)
- mh3.3d1 Re-check main hasn't moved; rebase if it has, then re-run mh3.3b.
- mh3.3d2 Merge per [gates](../gates.md). An identity gated client repo merges locally, never `gh pr merge`.
- mh3.3d3 Check `git log origin/main -1 --format='%an <%ae>'` is the right author, and Production starts building.

## Output
- the merged PR with the speed numbers, the `/code-review` and `review` sign offs, and what
  was seen per screen; the step moved in `run.md` and the Build Hub

## Exit
- the PR shows speed numbers for every touched page, each inside the budget and within 10 percent of main, or the builder's logged reason
- `/code-review` has no open bug and `review` signed off
- the PR records what was seen at 1280 and 375, and the row check "ok"
- main's HEAD author is the right identity and a Production build started
