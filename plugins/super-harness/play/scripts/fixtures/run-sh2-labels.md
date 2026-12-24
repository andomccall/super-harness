# Fixture: SH2 labels before and after 2.22.0

Checked by `node scripts/test-sh2-labels.mjs`. Rows dated before 2026-12-24 use the old SH2
labels and are read through `sh2/README.md` § Old labels; later rows use the new ones. Every row
names its step's writer, skills and checkers, so the run is "ok" only when each label finds the
step it means.

## Step log

| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|---|---|
| 2026-12-20 | 09:00 | 09:30 | SH2 mh1.3 Campaign | `marketer` | `marketing:campaign-plan`, `funnel-sheet`, `small-business:speed-to-lead` | `critic` · pass, `ledger` · pass | none | `campaign.md` |
| 2026-12-20 | 09:30 | 10:00 | SH2 mh2.1 Pitch | `design`, `marketer` | `marketing:draft-content`, `design:ux-copy`, `deck`, `crm-setup` | `critic` · pass, `compliance` · pass, `design:accessibility-review` · pass, `design:design-critique` · pass | none | `pitch.md` |
| 2026-12-20 | 10:00 | 10:20 | SH2 mh3.3a Testimonial ask | `marketer` | `small-business:review-reputation`, `recap` | `critic` · pass, `compliance` · pass | none | `asks.md` |
| 2026-12-24 | 09:00 | 09:40 | SH2 mh1.4 Sales deck | `marketer`, `design` | `marketing:draft-content`, `design:ux-copy`, `deck`, `recap` | `critic` · pass, `compliance` · pass, `design:accessibility-review` · pass, `design:design-critique` · pass | none | `sales-deck.md` |
| 2026-12-24 | 09:40 | 10:00 | SH2 d2 Proposal | `marketer` | `small-business:proposal-builder`, `recap`, `crm-setup` | `critic` · pass, `ledger` · pass, `compliance` · pass | none | `proposal.md` |
| 2026-12-24 | 10:00 | 10:30 | SH2 mh3.3 Quiz and certification | `marketer` | `recap` | `critic` · pass, `compliance` · pass | none | `certifications.md` |
| 2026-12-24 | 10:30 | 10:50 | SH2 mh2.4h Testimonial and reviews | `marketer` | `small-business:review-reputation`, `recap` | `critic` · pass, `compliance` · pass | none | `testimonial.md` |
