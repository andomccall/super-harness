# P4 The terms: what the buyer commits to

Serves: both lines in `objective.md`: terms decide whether the first sale turns into a second
month, and how much a refund or a cancel costs the client.
Runs in: see [README.md](README.md). Entry: P3.
Agent: writer `marketer` in SH2, `scout` in SH1 · checker `critic`, `ledger`, `compliance`
Skills: none
STOP: none (the client picks when they're ready: [README](README.md) § Who decides)

## Input
- `pricing.md` § Model and § Ladder, `interview.md`, [terms-compliance.md](terms-compliance.md)

## The menu, with the default by model

| Term | Choices | Default |
|---|---|---|
| Payment timing | all up front; deposit then milestones; monthly in advance; yearly in advance at a discount; in arrears for usage | Project and custom: 50% deposit, rest on milestones. Subscription and retainer: monthly in advance. Usage: in arrears |
| Commitment | month to month, cancel anytime; a minimum term (3, 6, 12 months); per project | month to month, with a yearly prepay option |
| Cancelling | notice period; what's owed on cancel; access after cancel | 30 days notice, nothing owed past the paid period |
| Guarantee or refund | none; a money back window; a result guarantee (redo or refund if a named result isn't met); a trial | a 14 day money back window, or one redo for project work |
| Price changes | locked for the term; changed with notice | 30 days written notice, never mid term |
| Late payment | a grace period, then a pause of service | 10 day grace, then service paused |
| Change orders (project, custom) | priced as a new line, in writing before work | in writing before work |

## Do
- P4a For each term, pick one choice from the menu and write why in one line; the default stands unless the interview says otherwise.
- P4b Write the guarantee in words a buyer can test: what's promised, by when, what they get if it misses.
- P4c Write the refund cost: the most a guarantee or cancel can cost the client in a month, at the expected number of buyers.
- P4d List the states the client sells to; `compliance` checks each against [terms-compliance.md](terms-compliance.md).

## Output
- `pricing.md` § Terms: one line per term, the guarantee, the refund cost, the states

## Exit
- every term in the menu has one choice and a reason
- the guarantee names the promise, the date and the remedy
- the refund cost is a number with its math (`ledger`)
- `compliance` reported every [terms-compliance.md](terms-compliance.md) rule for each state: pass, or the change it needs
