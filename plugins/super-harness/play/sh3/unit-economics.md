# SH3 Unit economics

Serves: both lines of `objective.md`. Short term: the 90 day line is checked against what a
customer costs to win and what one is worth. Long term: the 12 month line grows on customers
that pay back, not on spend that never comes back.
Runs in: every mode with SH3, baseline at SH3 mh1.2, re-read each quarter at SH3 mh4.1.
Entry: `money-map.md` (SH3 mh1.2); the SH2 funnel sheet when SH2 has run; `pricing.md` § Model (P2) when it exists.
Agent: writer `operator` · checker `ledger`, then `critic`
Skills: `small-business:cash-flow-snapshot` (unverified until SH3 mh1.0f)
STOP: none

## Input
- `money-map.md`, `funnel-sheet.md` (SH2), `pricing.md`, the CRM's customer list with start
  and end dates, by export path

## Do
- SH3 ue1 Take each paid channel's CAC from the SH2 funnel sheet (F10); write only the blended CAC (all sales and marketing spend over new customers in the same period) and any channel F10 doesn't cover.
- SH3 ue2 Write the gross margin per customer per month: average revenue per customer minus the cost to deliver to them (P2's cost per unit times units per customer per month, or the money map's cost of goods per customer).
- SH3 ue3 Write how long a customer stays: months stayed = 1 / monthly churn rate, with churn from the CRM (customers who left in the month over customers at its start, averaged over the months on record; from the SH2 buyer renewals calendar when SH2 has run). Under three months of history, mark it `[baseline needed]`, with the industry churn from P2's source as the stand-in, named.
- SH3 ue4 Write lifetime value: margin per month times months stayed.
- SH3 ue5 Take each paid channel's payback from F10; write the blended payback (blended CAC over margin per month, in months) and the ratio of lifetime value to blended CAC.
- SH3 ue6 Read each against the objective: whether the 90 day line can be bought at today's CAC with the cash on hand (at the baseline, the money map's runway; after SH3 mh3.1c, the 13 week forecast), and which channel pays back fastest.
- SH3 ue7 Each quarter at SH3 mh4.1, re-run ue1 to ue6 beside the last quarter and the baseline.

## Output
- `<run>/sh3/unit-economics.md`: CAC by channel, margin per customer, months stayed, lifetime
  value, payback, the ratio, the read against the objective, each quarter below the last

## Exit
- `ledger` rejects any figure that doesn't tie to the money map, the funnel sheet or the CRM export, and any number with no math shown
- a figure another step already computes (F10's channel CAC and payback) is linked by its label, never recomputed
- every number is a figure with its source, or `[baseline needed]` with the stand-in named
- `critic` rejects a read that doesn't name the objective line it tests
