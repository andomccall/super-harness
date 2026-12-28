# Fixture: misses a Step log admits to

Checked by `node scripts/test-run-misses.mjs`; expected misses are in `run-misses.expected.json`.
Each row that says a skill wasn't called, or that someone other than the named writer wrote the
step, is flagged; the clean rows and the rule 38 flex row aren't, nor is
an SH4 label from before 2.33.0, whose step file is gone.

## Step log

| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|---|---|
| 2026-12-08 | 09:00 | 09:10 | SH1 mh2.2 clean | `design` | none | `critic` · pass, `design:accessibility-review` · pass, `design:design-critique` · pass | none | a |
| 2026-12-08 | 09:10 | 09:20 | SH1 mh4.4 a skill not called | `scout` | `recap`, `observe` not called | `critic` · pass | none | b |
| 2026-12-08 | 09:20 | 09:30 | UH0.5 the writer ruled out | general agent, not `scout` | `discovery` | `critic` · pass | none | c |
| 2026-12-08 | 09:30 | 09:40 | UH0.3 a logged miss | `scout`, rule 38 miss | none | `critic` · pass | none | d |
| 2026-12-08 | 09:40 | 09:50 | SH1 mh1.2 the session wrote it | `scout` · `goals`, main session wrote the fixes | `discovery`, `verb-sweep` | `critic` · pass | none | e |
| 2026-12-08 | 09:50 | 10:00 | SH1 mh4.2 a slash skill missed | `build` | none | `review` · pass | none | f |
| 2026-12-08 | 10:00 | 10:05 | SH1 mh4.3 the flex | main session (rule 38 flex), not `observer` | `observe` | `critic` · pass, `ledger` · pass | none | g |
| 2026-12-08 | 10:05 | 10:10 | SH4 mh1.4 an old SH4 label | `operator` | none | `critic` · pass | none | g |
| 2026-12-08 | 10:10 | 10:20 | TU the true-up | `sweep` · `scout` | `trueup` | `review` · pass, `critic` · pass | none | h |
| 2026-12-08 | 10:30 | 10:40 | SH1 mh3.2 an extra writer in the writer's place | `my-build` | `work` | `review` · pass | none | j |
| 2026-12-08 | 10:40 | 10:50 | SH1 mh3.1 the plugin's full name | `super-harness:build` | `work` | `review` · pass | none | k |
| 2026-12-08 | 10:20 | 10:30 | TU4 the wrong writer, no review | `build` | `trueup` | `critic` · pass | none | i |
