# Agent scores, <today>

Window: 2027-02-01 to <today>. 2 runs, 11 checked steps. Read the count before the percentage.

**Too few to call.** No agent has 10 checked steps across 3 runs in the window.

## Writers
| Agent | First pass | Unknown | Logging only | Rounds to pass | Runs | Repeats | Minutes on its steps |
|---|---|---|---|---|---|---|---|
| `scout` | 1 of 5 (20%), too few | 1 | 1 | 1.8 (4 known) | 2 | 1 | 165 |
| `build` | 1 of 2 (50%), too few | 0 | 0 | 1.5 (2 known) | 1 | 1 | 120 (50% estimated) |
| `db` | 1 of 1 (100%), too few | 0 | 0 | 1.0 (1 known) | 1 | 0 | 60 |
| `design` | 0 of 1 (0%), too few | 0 | 0 | 2.0 (1 known) | 1 | 0 | 150 |
| main session | 1 of 1 (100%), no agent file | 0 | 0 | 1.0 (1 known) | 1 | 0 | [unknown] |

## Shared steps
| Together | First pass | Each alone | Minutes on its steps |
|---|---|---|---|
| `build` + `db` | 0 of 1 (0%), too few | `build` 50%, `db` 100% | 150 |

Handoffs: 3 of 6 round one fails with a reason (50%). `design` -> `build` 1, `scout` -> `design` 1.
Old rows don't say why a shared step failed, which agent caused it, or whether a solo step failed on what it was handed.

## Checkers
| Checker | Steps checked | Failed round one | Misses found later |
|---|---|---|---|
| `critic` | 8 | 5 | 0 (1 of 2 runs has a file) |
| `review` | 4 | 2 | 3 (1 of 2 runs has a file) |
| `ledger` | 1 | 0 | 0 (1 of 2 runs has a file) |
| `compliance` | 1 | 0 | 0 (1 of 2 runs has a file) |
| visual check | 1 | 0 | 0 (1 of 2 runs has a file) |

Tied to no checker: 3 [unknown]. No step covers it: 1.
- no step covers it, client-b/new-format, 2027-02-08: no way to undo a send

## Not counted
1 row with no End.
Minutes are [unknown] for 1 run with no times.
1 lesson with no id.
client-a/no-log: no Step log.
client-a/unreadable: no Checker column.
client-a/thin: two copies, the one with more rows is used, not runs/client-a/thin/run.md.
