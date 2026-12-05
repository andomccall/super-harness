# SH1 mh1.1i Type, build or buy, market (old 1.1i to 1.1k)

Serves: both lines in `objective.md`. Decides whether building is the fastest way to the short
term line and the cheapest way to hold the long term one, before scope locks ([rule 20](../rules.md)).
Runs in: every mode with SH1, inside UH0 discovery as SH1's add-on; UH0.7 waits on it (a bought tool gets
no board). Entry: UH0.6 done; mh1.1f done when the type is Replace.
Agent: writer `scout` · checker `critic`, and `ledger` on the running costs and `pricing.md`
Skills: `discovery`
STOP: none

## Input
- `intake.md` (stack map), `interview.md`, `replacement.md` (when Replace), `objective.md`

## Do: the build type (mh1.1i)
- mh1.1i1 Name each build's type: Net new (a product that doesn't exist yet), IP to software (their know-how as a product), Extend (built on a platform they keep), Replace (a platform turned off).
- mh1.1i2 A Replace build without `replacement.md` goes back to mh1.1f.

## Do: build or buy (mh1.1j)
- mh1.1j1 List the off the shelf candidates: name, plan, price a month.
- mh1.1j2 Draft the verb list: every thing a user touches and its verbs, from `interview.md` and `intake.md`.
- mh1.1j3 Score each candidate: the percent of that verb list it covers, with the misses named.
- mh1.1j4 Write in one sentence whether building gives them an edge, and what the edge is.
- mh1.1j5 Price running costs a month for buy and for build.
- mh1.1j6 Apply the verdict rule: buy if a candidate covers 80% of the verb sweep and building gives no edge; build otherwise.
- mh1.1j7 Mark the verdict provisional. mh1.2c re-scores it against the full verb sweep and flips it if the rule now says so.
- mh1.1j8 Score a site on a site builder (Squarespace, Webflow, Wix) build or buy like any tool. A bought site keeps its builder and gets UH0.7 boards only if it's being redesigned.
- mh1.1j9 Record each price's evidence in `scope.md`: the pricing page URL (or the invoice), the figure as read, the date read.

## Do: internal or go to market (mh1.1k)
- mh1.1k1 Name it: internal (the client runs it) or go to market (the client sells it).
- mh1.1k2 Go to market: scan Product Hunt and Crunchbase for companies already doing it: name, what they do, funding raised.
- mh1.1k3 Record the search terms used, so "none found" is checkable.
- mh1.1k4 Carry the scan into `plan.md` beside the objective at mh1.2 ([rule 21](../rules.md)).
- mh1.1k5 Go to market: run P1 to P3 of [price and terms](../price/README.md).
- mh1.1k6 Go to market: write `pricing.md` § Market, Model and Ladder, every figure marked draft.

## Output
- `scope.md` in the run folder, sections Build type, Build or buy, Market
- go to market: `pricing.md` in the run folder (P1 to P3)

## Exit
- every build has a type
- every candidate has a coverage percent and its misses
- the verdict states the coverage, the edge sentence, both monthly costs, and the rule applied
- go to market: the scan table and its search terms, or "none found" with the terms
- go to market: `pricing.md` meets the P1 to P3 Exits ([../price/README.md](../price/README.md))
- `ledger` checks every price against its mh1.1j9 record (URL or invoice, figure, date), and every `pricing.md` figure and the band math
