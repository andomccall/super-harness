# Fixture: rows in the rule 38(f) format, and one old cell

Checked by `node scripts/test-agent-scores.mjs`. All made up.

## Step log

| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|---|---|
| 2027-02-01 | 09:00 | 10:00 | UH0.2 Aim | `scout` | none | `critic` · r1 fail (work: no source for the pass count), r2 pass; `ledger` · r1 pass | L-002 | c.md |
| 2027-02-01 | 10:00 | 10:30 | UH0.3 Mode | `scout` | none | `critic` · r1 pass | none | c.md |
| 2027-02-01 | 10:30 | 11:00 | UH0.5 Intake | `scout` | none | `critic` · r1 fail (logging: `ledger` pass not filed), r2 pass | none | c.md |
| 2027-02-02 | 09:00 | 11:00 | UH0.7 Look | `design` | none | `critic` · r1 fail (handoff from scout: the list had no phone sizes) | L-r1 (a list names its sizes) | c.md |
| 2027-02-02 | 11:00 | 11:30 | UH0.7 Look | `design` | none | `critic` · r2 pass; `design:accessibility-review` and `design:design-critique` · r1 pass | L-r1 | c.md |
| 2027-02-03 | 09:00 | 10:00 | SH1 mh3.1, E1 import | `build` | none | `review` · r1 pass | keep the header row | PR 61 |
| 2027-02-03 | 09:00 | 10:00 | SH1 mh3.1, E1 tables | `db` | none | `review` · r1 pass | none | PRs #62 and #65 |
| 2027-02-03 | 10:00 | ~11:00 | SH1 mh3.1, E2 export | `build` | none | `review` · r1 fail (work, handoff from design: no empty state), r2 pass | L-r1 (a list names its sizes) | PR 63 |
| 2027-02-04 | 09:00 | 12:00 | SH1 mh3.1, E3 send | `build`; `db` | none | `review` · r1 fail (handoff from design: no undo drawn); `compliance` · r1 pass | L-r2 (a send has an undo) | PR 64 |
| 2027-02-04 | 10:00 | 10:30 | waiting: the owner's answer | the owner | none | none | none | |
| 2027-02-04 | 11:45 | 12:15 | waiting: the owner's second answer | the owner | none | none | none | |
| 2027-02-05 | 09:00 | | UH0.8 Resume | `scout` | none | `critic`: pass on the 2nd check | none | c.md |
| 2027-02-05 | 10:00 | 10:45 | SH1 mh1.1e People | `scout` | none | `critic` · r1 pass; `ledger` · pass | none | c.md |
