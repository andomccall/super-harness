# Fixture: Step log times (rule 38e)

Checked by `node scripts/check-run.mjs --json scripts/fixtures/run-times.md`; expected totals are
in `run-times.expected.json`. Rows name no real step, so every row is a "no step file" miss; only
the time math is under test.

## Step log

| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|---|---|
| 2026-12-08 | 23:40 | 00:20 | T1 past midnight | `scout` | none | `critic` · pass | none | a |
| 2026-12-09 | 09:00 | 2026-12-11 10:00 | T2 STOP: yes | the client | none | none | none | b |
| 2026-12-11 | 10:00 | 10:30 | T3 with a wait inside | `scout` | none | `critic` · pass | none | c |
| 2026-12-11 | 10:10 | 10:20 | waiting: option box | the owner | none | none | none | d |
| 2026-12-11 | 11:00 | 10:00 | T4 swapped | `scout` | none | `critic` · pass | none | e |
| 2026-12-11 | 12:00 |  | T5 parallel, still running | `scout` | none | `critic` · pending | none | f |
| 2026-12-11 | 12:05 |  | T6 last, still running | `marketer` | none | none | none | g |
