# Fixture: one miss per row

Checked by `node scripts/test-questions.mjs`, with what's expected written there by hand.

## Open questions

| # | Raised | Who | Topic | If | Question | Today (source) | Default | State |
|---|---|---|---|---|---|---|---|---|
| 1 | | owner | Delivery | | No date | none | yes | open |
| 2 | 2027-01-04 | - | Delivery | | Nobody to answer it | none | yes | open |
| 3 | 2027-01-04 | owner | | | No topic | none | yes | open |
| 4 | 2027-01-04 | owner | Delivery | | No state | none | yes | |
| 5 | 2027-01-04 | owner | Delivery | | Today left out | | yes | set aside |
| 6 | 2027-01-04 | owner | Delivery | | No default and no reason | none | | late |
| 7 | 2027-01-04 | owner | Deliveries | | A topic that isn't on the map | none | yes | open |
| 8 | 2027-01-04 | owner | other: | | Other, with no name | none | yes | open |
| 9a | 2027-01-04 | owner | Delivery | 9=A | A parent in neither table | none | yes | open |
| 10 | | owner | Delivery | | A weekly row still needs its date | | | weekly |
| 11 | 2027-01-04 | owner | Delivery | | A state misspelled | none | yes | set asied |
| 12 | 2027-01-04 | owner | Delivery | | A state that isn't one | none | yes | parked |
| 13 | 2027-01-04 | owner | Delivery | | Two states | none | yes | open, late |
| 14 | 2027-01-04 | owner | Delivery | | Bikes | scooters, the pipe not escaped | none | yes | late |

| 15 | 2027-01-04 | owner | Delivery | | A blank line above, and no reason | none | none: | set aside |
| 15 | 2027-01-04 | owner | Delivery | | A number used twice | none | yes | open |
| 16 | 2027-01-04 | owner | Delivery | | | none | yes | open |
| 17 | 2027-01-04 | owner | Delivery | | A cell too many | none | yes | weekly | x |

## Decisions

| # | Date | Topic | Decided | From | Changed | Replaces |
|---|---|---|---|---|---|---|
| D1 | 2027-01-04 | Bikes | A topic that isn't on the map | Q20 | nothing | none |
| D2 | 2027-01-05 | Delivery | Replaces a row that isn't there | Q21, late | nothing | D9 |
| D3 | 2027-01-05 | Delivery | | Q22 | nothing | none |
| D4 | 2027-01-05 | Delivery | No From | | nothing | none |

## Step log

| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |
|---|---|---|---|---|---|---|---|---|
| 2027-01-04 | 09:00 | 09:30 | SH1 mh4.2 Security sweep | `build` | `/security-review` | `review` · r1 pass | none | x |
