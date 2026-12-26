# The true-up (TU): everything asked for, against what's live

Serves: both lines in `objective.md`. Short term: an ask the client made and never got is found and
fixed before it costs the 90 day line. Long term: each miss closes the leak that let it through,
so the next build doesn't repeat it.
Runs in: every mode with SH1, on its own after SH1 mh4.2 and before SH1 mh4.3 closes the books; monthly once a PR has
merged ([SH4](../sh4/README.md) mh1.1 to mh1.4); and any time on command (`/trueup`), in any mode, mid-build too. Entry: a client repo with at least one merged PR.
Agent: writers `sweep` (the searches, the live check and its recheck), `scout` (the master table, the fix plan, the leaks) · checkers `review` (the done rows, from the recheck), `critic` (the rest)
Skills: `trueup`
STOP: none; gates: anything sent to the client, and every gate a fix hits when it's built ([gates](../gates.md))

## Input
- the client's repo at origin/main, its PRs and branches, its build queue and intake ledger where it keeps them
- `run.md`, `objective.md` and the agreed scope, where they exist; the last `trueup.md`, when there is one
- the mailbox, call recordings and notes, design artifacts and their comments, in-app feedback, chat

## Do
- TU0 Take the range from what was typed: `/trueup` runs every line; `/trueup <lanes>` runs TU2 for those lanes only; `/trueup open` skips TU2 and TU3, except the code lane (TU2f), which every full or `open` run lists fresh.
- TU1 Set the window for each lane. First run: from the first contact to today. Later runs: from the end of that lane's last completed read, plus every item its `Not read:` line names. A lane that was skipped or couldn't be read keeps its old window, so nothing falls between runs.
- TU1a List each person who can ask for something in § People: name, role, email domain, and what they have the final say on.
- TU2 Search every source at once, one `sweep` agent per lane, no more at a time than the machine's own agent limit; each writes its own file in a new folder for this run and changes nothing at the source:
  - TU2a mail: the client's email, its attachments and shared documents.
  - TU2b calls: every call recording, transcript and call log, including the ones in the CRM.
  - TU2c design: every design artifact, board and prototype, with its comments and change requests.
  - TU2d record: the agreed scope, in-app feedback, `requests.md`, chat, the intake ledger, `run.md` § Open questions.
- TU2f code: every open PR, and every branch with commits not in main, on GitHub and on this machine. One row each; a branch with an open PR is that PR's row. A branch whose PR merged by squash isn't unmerged. Listing only: nothing is closed, merged, deleted or commented on.
- TU2e Reuse a sweep another session already ran in this window: convert it to the lane's file, then search only what it didn't cover.
- TU3 Merge the lanes into one master table, one row per ask, each row naming every sweep row behind it. No sweep row is dropped: a duplicate joins its row, and something that isn't an ask gets a `declined` row that says why.
- TU3a Read each ask against later ones on the same thing. When a later decision by someone with the say on it replaces an earlier ask, the earlier row is `superseded` and names the row that won. When two people disagree and neither has the clear say, it's a `question`.
- TU3b Tie each code row to the ask it builds, by the T id, in § Open code. No ask explains it: `orphaned`. Give every row one recommendation and why: `finish`, `close`, or `ask` (the default when nobody can say what it's for, or its last commit is under two days old). A PR that goes past its ask says so in Why.
- TU4 Check against the running app every new or open row, and any done row whose screen has changed since its live date. One `sweep` agent on the app lane: sign in as the role that asked, do the thing, write what was seen and the PR behind it. A merged PR, a closed ticket or a preview alone never makes a row `done`. `scout` then sets each checked row's Status and Evidence from `app.md`, on every range, `/trueup open` included.
- TU5 Write the fix for each `partial`, `not live` and `outstanding` row: what to build, its lane ([lanes](../lanes.md)), its size, its owner, in or out of the agreed scope, what it waits on. Order by the objective line it moves, then by age.
- TU5a Put every `question` row, and every row outside the agreed scope, in `run.md` § Open questions, asked in one numbered batch, deciding question first, its dependents under it, each with today's process and a default ([rules 14 and 48](../rules.md)); `trueup.md` § Questions lists their T ids. With no `run.md`, § Questions holds them.
- TU6 Mark each open row tracked or missed. Missed: no ledger row, queue item, `requests.md` row, PR or open question held it before this run. For each miss name the leak: the step, agent or route that should have caught it.
- TU6a For each leak write one change that stops the repeat, as a diff to the file that loads for this repo: an agent, a skill, the company mod, or a capture route ([comms loop](comms-loop.md)). A change that holds for every company goes through `sh-propose`, with no client names. The client can read these files: name the step that leaked, never a person.
- TU7 Run `play/scripts/trueup.mjs` on the master table; fix until it prints "ok". Two lines may stand, reported first in TU9: "never read: <lane>", and "code not read whole", which keeps the last whole list of PRs and branches.
- TU8 Spawn a second, fresh `sweep` to repeat the live check on ten done rows (all, when fewer), given only the asks and roles, never the first notes; it writes `recheck.md`. `app.md` isn't edited once `recheck.md` exists: a later check goes in a new dated folder, so what the first one missed stays on record. `review` compares it with `app.md` and the PRs and gives the verdict. `critic` checks the rest. A fail goes back to the writer, then a re-check. Run `trueup.mjs` again once `recheck.md` is written.
- TU9 Report the outstanding table first, then the orphaned PRs and branches with their recommendations, the counts, the questions and what couldn't be read. On the builder's yes, put the fixes in the build queue (or `plan.md`). A Pilot push starts at SH1 mh2.1a0. A Full ring item starts at SH1 mh1 and, when this run is at mh4, waits for mh4.4 to close or an `overrides.md` line ([rule 28](../rules.md)). A row outside the agreed scope opens the next run at [UH0.0](uh0.0-profile.md) on the owner's yes. The leak changes ride in the SH1 mh4.4 STOP, or are approved here when mh4.4 has closed. A true-up never closes a PR or deletes a branch on its own: the builder says yes to each by number. Log the whole true-up as one TU row in `run.md` § Step log; `/trueup open` logs as `TU open`, and a run of only some lanes as `TU only <lanes>`. Neither counts as the month's true-up, since not every source was searched.

## Output
- `trueup.md` in the run folder, one per client, updated each run: § Outstanding, § People, § Master, § Open code, § Questions, § Leaks, § Coverage, § Runs
- `trueup/<date>/` (`<date>-2` for a second run that day, never overwritten): one sweep file per lane read (mail, calls, design, record, code), `app.md` and `recheck.md`, as the `trueup` skill shapes them

## Exit
- `trueup.mjs` prints "ok", or only "never read" and "code not read whole" lines: every sweep row lands in exactly one master row, every row has its status's proof, and § Outstanding matches the open rows
- every lane has a completed read in some run; before SH1 mh4.3, one that doesn't has an `overrides.md` line
- § Coverage names each lane's window, its count read and everything not read
- every open PR and unmerged branch in the newest `code.md` is in § Open code once, tied to an ask or `orphaned`, with a recommendation and why; none was closed or deleted
- every `done` row has a live line in an `app.md`, same role and date
- `recheck.md` covers ten done rows, or all when fewer, and `review` passed it against `app.md`
- every open row has a fix, an owner and tracked or a named leak
- every superseded row names the row that replaced it, and § People gives that row's asker the say on it
- every leak has one change written as a diff, a proposal, or a line on why not
- each sweep file ends "Changed at source: none", and every Who is on § People
- the next step in the run is named, and nothing was built before the builder's yes
