# Fixture: steps taken out in 2.35.0

Checked by `node scripts/test-old-steps.mjs`. Every row before the last two logs a step that's gone, or the contract half of SH1 mh1.4, some with
a writer, skill or checker missing on purpose, and one from a machine still on an older plugin. All are history, so the run is "ok". The mh1.4b row is live: only its old writer and skills are let off.

## Step log

| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|---|---|
| 2026-12-20 | 09:00 | 09:20 | SH1 mh1.4 Contract | `scout` | `recap` | `critic` · pass | none | `contract.md` |
| 2026-12-20 | 09:20 | 09:30 | SH1 mh1.4 STOP: yes, signed | client | none | none | none | `contract.md` |
| 2026-12-20 | 09:30 | 09:40 | SH1 mh1.4b Build Hub | `scout` | none | `critic` · pass, `design:accessibility-review` · pass, `design:design-critique` · pass | none | hub |
| 2026-12-21 | 09:00 | 09:10 | SH1 mh1.3b8 Starter CRM line | `scout` | none | `critic` · fail | none | `proposal.md` |
| 2026-12-24 | 09:00 | 09:10 | SH2 d1 Pitch | `marketer` | none | `critic` · fail | none | `pitch.md` |
| 2026-12-24 | 09:10 | 09:20 | SH2 d3a Contract | `marketer` | none | `critic` · pass | none | `contract.md` |
| 2026-12-24 | 09:20 | 09:30 | SH2 d4d Hand-off | `marketer` | none | pending | none | `hand-off.md` |
| 2026-12-24 | 09:30 | 09:40 | SH3 mh1.0b4 Proposal | `operator` | none | `critic` · pass | none | `proposal.md` |
| 2026-12-24 | 09:40 | 09:50 | SH3 mh1.0b5 Signature | `operator` | none | `critic` · pass | none | `contract.md` |
| 2027-02-01 | 09:00 | 09:10 | SH1 mh1.4a Contract, an older plugin | `scout` | none | `critic` · r1 pass | none | `contract.md` |
| 2027-02-01 | 09:10 | 09:20 | SH2 d2 Proposal, an older plugin | `marketer` | none | `critic` · r1 pass | none | `proposal.md` |
| 2027-02-02 | 09:00 | 09:20 | UH0.1a0 Business terms | `scout` | none | `critic` · r1 pass | none | `business.md` |
| 2027-02-03 | 09:00 | 09:40 | SH1 mh1.4 Build Hub and decks | `design` | `build-hub`, `deck` | `critic` · r1 pass, `design:accessibility-review` · r1 pass, `design:design-critique` · r1 pass | none | hub |
