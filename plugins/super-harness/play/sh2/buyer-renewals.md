# SH2 Buyer renewals

Serves: both lines of `objective.md`. Short term: buyers who would renew or buy again inside
90 days are asked on time, not left to drift. Long term: the 12 month line grows on the buyers
the client already has, the cheapest sale in the business.
Runs in: every mode with SH2 for a client whose buyers renew, reorder or come back for service
(a subscription, a membership, a contract term, a maintenance cycle, a repeat purchase), at SH2
mh2.4g. Entry: `offer.md` (SH2 mh1.2), the capture table (SH2 mh2.1e), `customer-terms.md`
(P5) when it exists.
Agent: writer `marketer` · checkers `ledger` (the rates), `critic`, `compliance` (renewal
notices and cancel rules)
Skills: `funnel-sheet` (the method, for the rates)
STOP: none; gates: anything sent to a buyer, any change to a renewal or billing setting

The client keeping its own buyers. The firm's own contract with the client renews by itself
([contract](../templates/contract.md) § 4b); this is the client keeping its customers.

## Input
- `offer.md`, `customer-terms.md` (P5), the client's CRM customer list with start dates, terms and
  last purchase, by export path

## Do
- SH2 br1 Name the renewal event for this business: a subscription or term end, a membership year, a contract end, a service due date (a filter, an inspection, a checkup), or the usual time to buy again.
- SH2 br2 Put every current buyer on a renewal calendar in the CRM: the buyer, the date, the amount, the owner.
- SH2 br3 Write the asks, each drafted in the client's voice: 60 days out (the value they got, with their own numbers), 30 days out (the renewal offer: as is, an upgrade, or a longer term), 7 days out (the reminder), and the day after it lapses (the win back).
- SH2 br4 Quote the renewal notice and cancel path from `customer-terms.md` (P5); `compliance` checks each state against [terms-compliance.md](../price/terms-compliance.md) T4.
- SH2 br5 Give every buyer who leaves a reason code (price, result, fit, moved, went elsewhere, no reply) and a win back date.
- SH2 br6 Put the numbers on top: renewal rate (buyers renewed over buyers whose renewal date fell in the month, counted from the calendar); revenue kept (this month's revenue from buyers active 12 months ago over their revenue in the same month last year, upgrades named); the top two reason codes. When SH3 runs, its unit economics (ue3) takes churn from this calendar.
- SH2 br7 Run it in the client's CRM: the calendar and each ask as a scheduled draft the owner sends, or an automation the owner approved, never sent by the agent.

## Output
- `<run>/sh2/buyer-renewals.md`: the renewal event, the calendar's location and count, the four
  asks, the notice and cancel path, the reason codes, the numbers, the CRM setup

## Exit
- the renewal event is named; the top two reason codes are listed
- `compliance` passed each ask per [outbound compliance](outbound-compliance.md), and the notice and cancel path per [terms-compliance.md](../price/terms-compliance.md) T4
- every current buyer is on the calendar with a date, an amount and an owner
- the four asks are drafted and each says who sends it
- `compliance` passed the renewal notice and cancel path against the client's states
- `ledger` ties the renewal rate and revenue kept to the CRM export, with the math shown
- every lost buyer has a reason code and a win back date
- nothing was sent, renewed or charged by the agent
