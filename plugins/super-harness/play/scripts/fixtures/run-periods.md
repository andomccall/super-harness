# Fixture: one step run again each quarter and each month

Checked by `node scripts/test-run-periods.mjs`, with what's expected written there by hand. A tagged row is its own
pass: a fail in one quarter stays open whatever the next quarter says, and only its own fix round closes it.

## Step log

| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|---|---|
| 2027-01-20 | 09:00 | 09:30 | SH1 mh4.2 Security sweep | `build` | `/security-review` | `review` · r1 pass | none | x |
| 2027-03-20 | 09:00 | 09:30 | SH1 mh4.2 Security sweep, quarter 2027-Q1 | `build` | `/security-review` | `review` · r1 fail (work: a route with no limit) | L-r1 (check every route) | x |
| 2027-03-21 | 09:00 | 09:30 | The process, quarter 2027-Q1 | `observer` | `observe` | `critic` · r1 fail (work: no evidence) | L-r2 (quote the row) | x |
| 2027-03-21 | 09:00 | 09:30 | The process, fix round 2, quarter 2027-Q1 | `observer` | `observe` | `critic` · r2 pass | none | x |
| 2027-04-03 | 09:00 | 09:30 | SH4 mh4.3 Check-in, month 2027-03 | `marketer` | none | `critic` · r1 fail (work: too long); `ledger` · r1 pass; `compliance` · r1 pass | L-r3 (under 200 words) | x |
| 2027-05-03 | 09:00 | 09:30 | SH4 mh4.3 Check-in (month 2027-04) | `marketer` | none | `critic` · r1 pass; `ledger` · r1 pass; `compliance` · r1 pass | none | x |
| 2027-06-20 | 09:00 | 09:30 | SH1 mh4.2 Security sweep, quarter 2027-Q2 | `build` | `/security-review` | `review` · r1 pass | none | x |
| 2027-06-21 | 09:00 | 09:30 | The process, quarter 2027-Q2 | `observer` | `observe` | `critic` · r1 fail (work: a guess) | L-r4 (read the log) | x |
| 2027-09-21 | 09:00 | 09:30 | The process, quarter 2027-Q3 | `observer` | `observe` | `critic` · r1 pass | none | x |
