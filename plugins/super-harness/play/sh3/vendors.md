# SH3 Vendors

Serves: both lines of `objective.md`. Short term: the jobs the 90 day line needs aren't held up
by a supplier or eaten by a cost the price never covered. Long term: margin holds as volume grows.
Runs in: every mode with SH3 for a client that buys goods or subcontracts work to resell or
deliver, mapped at SH3 mh1.2g and re-read every month at SH3 mh3.1g. A client with none writes
"no vendors" once. Entry: `money-map.md` (SH3 mh1.2).
Agent: writer `operator` · checkers `ledger` (every cost), `critic`
Skills: `small-business:inventory-planner` (unverified until SH3 mh1.0f)
STOP: none; gates: any order, payment or contract with a vendor

## Input
- `money-map.md`, the books' vendor bills, purchase orders and contracts, by export path

## Do
- SH3 vd1 List every vendor: what they supply, the terms (price, minimums, lead time, payment due), the contract end, and who owns the relationship.
- SH3 vd2 Write the cost of goods per unit sold or per job, by product or service, from the bills.
- SH3 vd3 Mark single points of failure: a part or a service only one vendor supplies, with a backup named or `[no backup]`.
- SH3 vd4 For stock, write the reorder point per item: lead time times daily use, plus a buffer.
- SH3 vd5 Each month at SH3 mh3.1g, re-read cost of goods against the price in `pricing.md`, and flag any line whose margin fell.

## Output
- `<run>/sh3/vendors.md`: the vendor list and terms, cost of goods per unit, single points of
  failure, reorder points, each month's margin read below

## Exit
- every stocked item has a reorder point with its math
- `ledger` ties every cost of goods figure to the bills, with the math shown
- every vendor has terms and an owner; every single point of failure has a backup or `[no backup]`
- a client with no vendors says so in one line
- nothing was ordered, paid or signed by the agent
