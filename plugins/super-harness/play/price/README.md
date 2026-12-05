# Price and terms: the client's own price

A module, the one copy. It prices **the client's** product or service for **their** buyers and
writes the terms those buyers sign. It's never the firm's price: that stays one flat size tier
([../sh1/mh1.3-proposal.md](../sh1/mh1.3-proposal.md) mh1.3b), and no figure from here appears
in the firm's proposal.

## The idea

A ride app shows the same trip three ways, each with what you get, what you give up and a price.
The buyer picks a trade, not a number. This module does that for the client's offer, after first
picking how they charge at all (the model) and what the buyer commits to (the terms). The result
is a product on day one, not a quote, and a contract that matches it.

## The steps, in order

| Step | Settles | File |
|---|---|---|
| P1 | competitors' public prices and the market band | [p1-market.md](p1-market.md) |
| P2 | the model: how they charge (project, custom build, subscription, retainer, usage, outcome, hybrid), cost floor and value | [p2-model.md](p2-model.md) |
| P3 | the ladder: three rungs, add-on services, Priority, the custom route | [p3-ladder.md](p3-ladder.md) |
| P4 | the terms: payment timing, commitment and cancelling, guarantee or refund, price changes | [p4-terms.md](p4-terms.md) |
| P5 | the contract their buyers sign, from the template, and the card | [p5-contract.md](p5-contract.md) |

## Where it runs

- **Any mode with SH2:** SH2 mh1.2a0 runs P1 to P5 if `pricing.md` doesn't exist yet.
- **SH1 go to market** (the client sells what's built): SH1 mh1.1k5 runs P1 to P3. With SH2 in the
  mix, SH2 mh1.2a0 runs P4 and P5. SH1 alone: SH1 mh2.4d runs P4 and P5 before the freeze STOP,
  because the model and rungs are scope (plan gating, seats, billing, the pricing page).
- **Not run:** an SH1 internal build with no buyer, and SH3 alone. UH0.0h still gathers
  competitor prices on every run; a pricing gap seen there becomes a UH0.0j opening.

## Who decides

The client picks the model, the rungs, the prices and the terms. In any mode with SH2, that's in
the SH2 mh1.4 STOP packet. In SH1 go to market alone, it's the SH1 mh2.4 freeze STOP, before
the contract.
Until then every figure and term is marked draft. Never at SH1 mh1.3 or SH2 mh2.2: those are the
builder's STOPs on the firm's own price ([../gates.md](../gates.md)).

## Output

- `pricing.md` in the run folder: P1 to P4, and the card (P5)
- `customer-terms.md` in the run folder: the filled contract (P5)

Other files link these and never copy a figure.

## Logging (rule 38)

One Step log row per P step, even when another step calls the module: Step cell "P3 (via SH2
mh1.2a0)". A P step that runs before its STOP leaves P5e for the STOP's step to close.

## Checkers

`critic` on every step. `ledger` ties every figure to its recorded link and date, plus the band
and margin math (it can't open links; `critic` spot-checks two of them against the live page).
`compliance` on P4 and P5, line by line against [terms-compliance.md](terms-compliance.md), for
each state the client sells to.
