# Post mortem

## What broke

| Date | What broke | Source | Step | Checker | Cause |
|---|---|---|---|---|---|
| 2027-02-06 | the import skipped a row | PR 61 | mh3.1 E1 | review | tested on one file |
| 2027-02-06 | the export had no consent line | PR 63 | mh3.1 E2 | compliance | never checked |
| 2027-02-07 | the report was blank | PR 70 | mh3.1 E9 | review | no such item |
| 2027-02-08 | no way to undo a send | T-014 | none | none | no step lists undo |
| 2027-02-09 | the import lost its dates | T-021 | mh3.1 E1 | `review` | one date shape tested |

## What it cost
