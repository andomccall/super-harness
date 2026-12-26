# P2 The model: how they charge

Serves: both lines in `objective.md`: the model sets the cash the short term line runs on and
the churn the long term line has to beat.
Runs in: see [README.md](README.md). Entry: P1.
Agent: writer `marketer` in SH2, `scout` in SH1 · checker `critic`, `ledger`
Skills: none
STOP: none (the client picks when they're ready: [README](README.md) § Who decides)

## Input
- `pricing.md` § Market, `interview.md` (costs, capacity, how buyers budget), `objective.md`

## The menu

| Model | Charges | Fits | Watch |
|---|---|---|---|
| Project | one price for a defined result | a clear deliverable, one time | scope creep; needs a change order rule |
| Custom build | a scoped quote, a deposit, milestones | work that differs every time | quoting time; needs a minimum |
| Subscription (SaaS) | monthly or yearly, per account or per seat | software or a service used every month | churn; needs a cancel and renew rule |
| Retainer | monthly for a set amount of capacity | ongoing service with a steady load | unused hours; needs a rollover rule |
| Usage | per job, unit or hour | uneven demand, buyers who want to start small | unpredictable cash |
| Outcome | a share of a result (revenue, savings), with a floor | a result both sides can measure | the measure; needs a floor and a cap |
| Hybrid | a setup fee plus one monthly model | setup work up front, then ongoing value | two prices to explain |

## Do
- P2a Write the job in one line: the result the buyer pays for.
- P2b Pick 2 or 3 candidate models from the menu.
- P2c For each candidate, write one line each on: how the buyer budgets, when the client gets cash, churn risk, and where it lands in the band.
- P2d Write the cost to deliver one unit of the job: time at a named hourly cost, tools, third party fees, from `interview.md` with its source.
- P2e Write the value to the buyer: what the result is worth to them a month or a job, from `interview.md` or `objective.md`, with its source; "not measured" if it isn't.
- P2f Recommend one model, with the one line reason a buyer would accept.

## Output
- `pricing.md` § Model: the job, the candidates table, cost to deliver, value, the pick

## Exit
- 2 or 3 candidates, each with its four lines
- the cost to deliver has its parts and sources; the value has a source or "not measured"
- one recommended model with its reason, marked draft until the client picks
