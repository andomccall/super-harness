# P3 The ladder: three ways to buy

Serves: the short term line in `objective.md`: a buyer who sees three trades picks one instead of
asking for a quote.
Runs in: see [README.md](README.md). Entry: P2.
Agent: writer `marketer` in SH2, `scout` in SH1 · checker `critic`, `ledger`
Skills: none
STOP: none (the client picks when they're ready: [README](README.md) § Who decides)

## Input
- `pricing.md` § Market and § Model, `interview.md`

## The rungs

| Rung | The ride app's version | For the client's offer |
|---|---|---|
| Entry | the shared ride: cheapest, you wait and share | the job, with a trade the buyer can see: slower, shared, self serve, fewer touches |
| Standard | the everyday ride most people tap | the full job, the rung the client wants most buyers on |
| Premium | the black car | the job plus white glove: faster, done for you, a named person, more say |
| Add-on: Priority | pay more to be picked up first | one speed lever any rung can add, with a cap per period |
| Custom | a private charter | above Premium: a scoped quote with a minimum, for work the rungs don't fit |

## Do
- P3a Name each rung in the client's words, never a ride brand's name.
- P3b For each rung write: who picks it, what's in it, the trade it makes against the rung above in one concrete line ("48 hour turnaround, not same day"), its price on the P2 model's basis.
- P3c Place each price against the band: below, at or above the median, with the one line reason; with "no band", against cost and value.
- P3d Write each rung's margin: (price less the P2 cost to deliver) divided by price.
- P3e List the add-on services: each extra service, its price on the same basis or one flat fee, and which rungs can add it.
- P3f Name Priority: the lever, its price, its cap per period ("4 rush slots a month"), or "none" with the reason.
- P3g Write the custom route: when a buyer goes there, the minimum, and that it's quoted, or "none".
- P3h One price instead of three rungs (one fixed deliverable, a regulated price): write it and the reason in one line; P3c to P3g still apply to it.

## Rules (each is an Exit line)
- Standard sits at or near the median, unless P3c names the reason.
- Premium is at least 2x Standard, unless P3c names the reason.
- Entry's trade is something the buyer can see, never just less of the same thing.
- Every rung shares the P2 model's basis. Hybrid: the setup fee may differ by rung; the monthly basis is shared.
- Entry clears its cost with a margin of at least [FIRM: 30%], margin being (price less cost to deliver) divided by price.

## Output
- `pricing.md` § Ladder: the rungs, margins, add-ons, Priority, custom route

## Exit
- three rungs (or one price with its reason), each with who, what, trade, price, placement, margin
- Standard at or near the median, or its reason; Premium at least 2x Standard, or its reason
- Entry's trade line names something visible; all rungs on one basis
- Entry's margin is at least [FIRM: 30%] (`ledger`)
- Priority has a cap or "none"; the custom route has a minimum or "none"
- no ride brand's name anywhere the client or its buyers see; every figure marked draft
