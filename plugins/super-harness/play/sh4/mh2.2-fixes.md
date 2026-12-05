# SH4 mh2.2 Fixes

Serves: both lines of `objective.md`. Short term: a bug on what was delivered is fixed before it
costs the 90 day line. Long term: each fix lands on the as-built design, so the next build starts
from what's really live.
Runs in: every mode with SH4 where SH1 delivered software, the day a bug or Pilot push row is
typed (SH4 mh1.4b). Entry: that row in `<run>/sh4/support-log.md` (SH4 mh2.1).
Agent: writer `build` (the project's own, else `super-harness:build`) · checkers `review` and `/code-review`
Skills: `speed-test` (when the fix touches a page)
STOP: none; gates: SH1's ([../gates.md](../gates.md))

## Input
- the bug and Pilot push rows in `support-log.md`; the as-built canvas version
  ([../sh1/mh3.4c-as-built.md](../sh1/mh3.4c-as-built.md)); the client's repo

## Do
- SH4 mh2.2a Run each Pilot push row through SH1's short path as [../lanes.md](../lanes.md) sets
  it: mh2.1a0 on the as-built canvas, mh3.1 to mh3.4, then mh3.4c, each from its own step file
  with its own writer, checker and Step log row.
- SH4 mh2.2b Run a bug the same short path when it needs no migration, permission or integration.
- SH4 mh2.2c Run a bug that needs one of those as [Full ring as support](../lanes.md) (no price,
  no contract, SH1 mh1.3b6); it never becomes an mh3.2 candidate.
- SH4 mh2.2d Run SH2 after the fix when the mode has SH2 and the fix touches a campaign page
  ([../lanes.md](../lanes.md)).
- SH4 mh2.2e Write the PR link, the merge date and the live check onto the row.
- SH4 mh2.2f Reopen a fix the client reports again inside 30 days and mark the row a repeat.

## Output
- the fix PRs in the client's repo; their links, dates and live checks on `<run>/sh4/support-log.md`
- the as-built canvas version from mh3.4c for each fix that changed a screen

## Exit
- every fix that changed a screen ran mh2.1a0 before code and mh3.4c after live ([rule 39](../rules.md))
- every PR has the `review` verdict, and a speed test before merge when it touched a page
- no fix row is closed without a dated live check
- no bug on delivered work was moved to mh3.2 or priced
