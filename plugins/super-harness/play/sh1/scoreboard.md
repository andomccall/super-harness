# SH1 The scoreboard

Serves: both lines of every client's `objective.md`, across runs: how fast builds ship and what keeps
coming back, so the play's mh4 sees drift in numbers, not stories.
Runs in: every mode with SH1. A row is added at SH1 mh4.4. Entry: `sh1-post.md` written (SH1 mh4.3).
Agent: writer `scout` · checker `ledger` (every cell against its source)
Skills: none
STOP: none

One row per build, added at [mh4.4](mh4.4-upskill.md) from `sh1-post.md`. It's how mh4 learns
from numbers, not stories, and what the play's own mh4 reads each quarter
([play mh4](../uh/play-mh4.md)).

Every number comes from a source: git dates, the walkthrough change log, `live-vs-design.md`,
`sweep.md`, billing pages. A number not found is "[unknown]", never a guess.

## Columns

- **Build:** client and build name, with a link to its run folder.
- **Type:** Net new, IP to software, Extend, Replace (mh1.1i).
- **Discovery to signature:** days from UH0.4 to the mh1.4 signature.
- **Signature to live:** days from the signature to the mh3.4 live date.
- **Walkthrough changes:** the count in `walkthrough.md` § Changes.
- **Verb misses live:** verbs found missing at the mh3.4 live recheck.
- **Drift fixed:** drift rows fixed at mh4.1.
- **LCP:** at first deploy, and after the mh4.1 sweep, on the live domain.
- **Incidents, 30 days:** incidents in the first 30 days live.
- **Spend vs caps:** total spend against the named caps.
- **Live to mh4.4:** days from mh3.4 to the mh4.4 close; over 14 fails rule 28.
- **Objective, 90 days:** the line today against its baseline.

## Rows

| Build | Type | Discovery to signature | Signature to live | Walkthrough changes | Verb misses live | Drift fixed | LCP first, after | Incidents, 30 days | Spend vs caps | Live to mh4.4 | Objective, 90 days |
|---|---|---|---|---|---|---|---|---|---|---|---|

## Input

- `<run>/sh1-post.md` (SH1 mh4.3) and the sources named above

## Do

1. Add one row for the build, every cell from its source, "[unknown]" where none is found.
2. `ledger` ties each cell to its source.

## Output

- one new row in this file

## Exit

- The build has exactly one row, and every cell names its source or reads "[unknown]".
- `ledger` passed the row.
