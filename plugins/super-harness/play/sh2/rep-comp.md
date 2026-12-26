# SH2 device: Rep comp and the rep agreement

Serves: both lines of `objective.md`. Short term: the people who sell are paid in a way the
offer's margin can carry, so every win toward the 90 day number makes money. Long term: the pay
is what recruiting, job posts and pay samples are built from, so the sales team can grow without
changing the deal under anyone.
Runs in: any mode with SH2 where anyone but the owner sells, or will (a rep, a setter, a closer,
a partner on referral). Opened with the offer (SH2 mh1.2f), set by the owner at the mh1.4 STOP; a draft price is
enough to start, and pay figures stay draft until the price is picked;
read by mh1.3 (who sells), mh3.3 (certification), SH3 mh2.3 (the one copy of sales seats' pay)
and SH3's talent funnel (job posts, pay samples). Entry: `offer.md` (mh1.2), `pricing.md`.
Agent: writer `operator` · checkers `ledger` (every rate, margin and scenario ties to its source),
`compliance` (classification, state pay rules, earnings claims), `critic` (the package)
Skills: `funnel-sheet` (the method, for close rates and cycle length)
STOP: none (the client owner sets the comp inside the SH2 mh1.4 STOP)

The play isn't legal, tax or financial advice. Each business sets its own pay with its own
advisers; this device lays out the numbers and the questions so that decision is quick.

## Input
- `offer.md`, `pricing.md` (price, picked or draft, term, what's billed when), `customer-terms.md` (when a buyer can stop)
- the money: `unit-economics.md` and `money-map.md` (SH3) when they exist, else the gross margin
  per deal from the owner, dated
- `funnel-sheet.md` rates when they exist (close rate, cycle length), else `[baseline needed]`
- the client's current comp plan and rep agreement, by path, if any
- where reps work (states), from `team.md` (team setup) or the intake

## Do
- rc1 Name the seats: setter or SDR (finds and books), closer or AE (runs the call and signs),
  one person doing both, a partner on referral, a manager on override. One row each, with the
  lead sources each seat touches: self generated, set by a setter, a company lead.
- rc2 Benchmarks, per seat, with a source and a date for every figure: on target earnings, the
  base and variable split, commission rates in this industry and deal size, and what a commission
  only contractor typically gets for this seat. Two sources at least per seat; a figure with no
  source isn't used.
- rc3 The split by lead source: one table, a row per source (self generated, setter, company
  lead, referral), the percent to each seat, and the total the company pays on that deal.
- rc4 Test it against the money: per deal, for each tier and each lead source, the price, the
  gross margin in dollars, the commission in dollars, commission as a percent of revenue and of
  gross margin, and what the company keeps. Flag any row where commission takes more than half
  the gross margin, or where the company keeps less than its own floor (the owner names it).
- rc5 When it's earned and paid: on cash collected or on signing, which months count, recurring
  or rev share after the first term, refunds and chargebacks, the statement day. A buyer who can
  stop at a month end means commission is earned as cash lands, never paid up front.
- rc6 Bonuses and accelerators: write each option (a tier rate above a revenue line, a one time
  bonus at a target, a contest), its cost at each scenario, and `compliance`'s read on what it
  does to a contractor's status where reps work. Under a contractor model, set targets as rates
  that pay more, never as quotas the rep must hit, hours, territories or methods; those point to
  employee control. Under the ABC test (New Jersey, California, Massachusetts and others) any
  control weighs more. Where the answer is unclear, the option is written as the owner's call,
  with both sides, and left out of the pay samples until set.
- rc7 Pay scenarios, three at least: low (a rep who closes at the bottom of the benchmark close
  rate, slow start), middle (the funnel sheet's rates), top (the top of the range). Each row:
  deals a month by tier and source, cash collected by month for the first 12 months, earnings by
  month, the year's total. Rev share shown apart. Every input traced to rc2, rc4 or the funnel
  sheet.
- rc8 The pay samples: the outward version of rc7, words first (`marketer`, rule 46) and read by
  `compliance` (rule 47): "potential earnings", results vary, before the rep's own taxes and
  costs, the inputs stated, no promise. These are what job posts, the recruiting deck and the
  earnings page use; nobody writes a pay figure anywhere else.
- rc9 The rep agreement, as an outline the owner's paper is drafted from: the seat, contractor
  or employee, the comp plan as its schedule, notice, what happens to commission when a rep
  leaves, non solicitation, the governing state, the tax form (W-9 or W-4), how a change to the
  plan is made (a new dated version the rep signs). One outline per seat type.
- rc10 Lock: the owner's choices go in a dated "Set by" line. A change after that is a new
  version; reps already signed stay on theirs until they sign the new one.

## Output
- `docs/clients/<slug>/sh2/rep-comp.md`: seats, benchmarks with sources, the split, the money
  test, earned and paid rules, bonus options and their read, the three scenarios, the Set by line
- `docs/clients/<slug>/sh2/pay-samples.md` (outward) and `rep-agreement-outline.md`

## Exit
- `ledger` ties every rate to its source and every scenario row to its inputs, and the money test foots
- no row in the money test takes more than half the gross margin without the owner's dated yes
- every benchmark figure has a source and a date
- `compliance` has read the classification, every bonus option, the pay samples and the agreement outline, dated, with each must change made
- the pay samples say potential earnings, results vary, and before taxes and costs, and match rc7
- SH3 mh2.3 and the talent funnel link this file for sales seats, never a second copy
