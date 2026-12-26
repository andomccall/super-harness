# Fixture: which rows make one step

Checked by `node scripts/test-agent-scores.mjs`. All made up.

- **L-k1**: a list names who keeps it,
  and how often

## Step log

| Date | Start (-05:00) | End (-05:00) | Step | Writer | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|---|
| 2026-12-20 | 08:00 | 08:10 | UH0.2 Aim | main session | `critic` · fail | none | b.md |
| 2026-12-20 | 09:00 | 10:00 | UH0.2 Aim (re-run) | `scout` | `critic` · fail | L-k1 | b.md |
| 2026-12-20 | 09:30 | 10:30 | UH0.2, a changed brief | `scout` | `critic` · fail, then pass | none | b.md |
| 2026-12-20 | 10:30 | 10:40 | UH0.2 fix round 2 | main session | `critic` · pass | none | b.md |
| 2026-12-20 | 11:00 | 12:00 | UH0.3 to UH0.5 | `scout` | `critic` · pass | L-k1 | b.md |
| 2026-12-20 | 12:00 | 12:05 | Fix pass, UH0.2 to UH0.4 | `scout` | `critic` · fail | none | b.md |
| 2026-12-20 | 12:05 | 12:10 | Fix round 1, everything | `scout` | `critic` · fail | none | b.md |
| 2026-12-20 | 12:10 | 12:20 | UH0.4 re-check | main session | `ledger` · fail | none | b.md |
| 2026-12-21 | 09:00 | 10:00 | SH1 mh3.1, E1 import | `build` | `review` · fail | none | b.md |
| 2026-12-22 | 09:00 | 09:30 | SH1 mh3.1, E1 import (continued) | `build` | `review` · pass | none | b.md |
| 2026-12-21 | 10:00 | 11:00 | SH1 mh3.1, E2 export | `build` | `review` · pass | L-k2 (the export names its file) | b.md |
| 2026-12-21 | 09:00 | 09:20 | SH1 mh3.1, E1 tables | `db` | `review` · pass | L-k3 | b.md |
| 2026-12-21 | 12:00 | 13:00 | SH1 mh3, Epic 1 batch B, B1 to B3 | `build` (screens), `db` (tables) | `review` · fail | L-k3 | b.md |
| 2026-12-21 | 13:00 | 13:30 | SH1 mh3, Epic 1 batch B, B5 | `build` | `review` · pass | L-k2 (the export names its file) | b.md |
| 2026-12-21 | 13:30 | 14:00 | SH1 mh3.1 Branch, main merged in | `build` | `review` · pass | none | b.md |
| 2026-12-21 | 14:00 | 14:10 | Last fixes | `build` | `review` · fail | none | b.md |
| 2026-12-20 | 14:00 | 15:00 | SH2 mh1.2 Offer | `marketer` | `critic` · fail | L-k4 | b.md |
| 2026-12-20 | 14:00 | 15:00 | P1 (via SH2 mh1.2a0) | `marketer` | `critic` · pass | L-k4 | b.md |
| 2026-12-20 | 14:00 | 15:00 | P2 (via SH2 mh1.2a0) | `marketer` | `critic` · pass | L-k4 | b.md |
| 2026-12-20 | 14:00 | 15:00 | P3 (via SH2 mh1.2a0) | `marketer` | `critic` · pass | L-k4 | b.md |
| 2026-12-20 | 14:00 | 15:00 | P4 (via SH2 mh1.2a0) | `marketer` | `critic` · pass | L-k4 | b.md |
| 2026-12-20 | 14:00 | 15:00 | P5 (via SH2 mh1.2a0) | `marketer` | `critic` · pass | L-k4 | b.md |
| 2026-12-23 | 09:00 | 09:30 | SH2 mh1.3 Push | `marketer` | `critic` · pass | L-014 | b.md |
| 2026-12-24 | 09:00 | 09:30 | SH2 mh1.3 Scripts | `marketer` | `critic` · pass | L-014 | b.md |
| 2026-12-24 | 09:30 | 09:40 | waiting: the owner's pick | the owner | none | none | |
| 2026-12-24 | 09:40 | 09:50 | UH0.7 STOP: the owner's yes | the owner | none | none | |
| 2026-12-24 | 10:00 | 10:30 | UH0.7 Look (STOP, files done) | `design` | `critic` · pass | none | b.md |
| 2026-12-24 | 11:00 | 11:30 | SH1 mh1.2 Plan (with mh1.2c) | `scout` | `critic` · pass | L-013 | b.md |
| 2026-12-24 | 12:00 | 12:30 | SH1 mh1.1e, mh1.1i | `scout` | `critic` · mh1.1e pass, mh1.1i fail | L-x1a to L-x1d | b.md |
