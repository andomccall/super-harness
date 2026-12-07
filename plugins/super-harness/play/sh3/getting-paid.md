# SH3 Getting paid

Serves: both lines of `objective.md`. Short term: revenue the 90 day line counts is cash in the
bank, not an unpaid invoice. Long term: collections, failed payments and refunds run on a rule,
so growth doesn't outrun the cash that carries it.
Runs in: every mode with SH3, mapped at SH3 mh1.2 and run every month at SH3 mh3.1. Entry:
`money-map.md` (SH3 mh1.2); `pricing.md` § Terms (P4) once it exists.
Agent: writer `operator` · checkers `ledger` (every figure), `critic` (the flow), `compliance`
(dunning messages, card retries, refunds against the terms)
Skills: `small-business:invoice-chase`, `small-business:cash-flow-snapshot` (each unverified until SH3 mh1.0f)
STOP: none; gates: anything sent to a customer, any refund, any change to a payment setting

The client's own money coming in, from its buyers. SH1 mh1.3 is the firm's price to the client;
this is the client's cash from its customers.

## Input
- `money-map.md`, `pricing.md` § Terms, the billing tool and the books, by export path

## Do
- SH3 gp1 Map the flow, one row per way the client gets paid: how a buyer is invoiced or charged (card on file, invoice, deposit, financing, cash), the tool, who sends it, the terms (due in N days).
- SH3 gp2 Write the aging: receivables at 0 to 30, 31 to 60, 61 to 90 and over 90 days, with the total and the five largest.
- SH3 gp3 Write the collections cadence: the reminder before the due date, on it, and after it at set days, then who calls, then what happens at 90 days. Each message drafted in the client's voice.
- SH3 gp4 Write the retries for the late payment term in `pricing.md` § Terms (P4): how many, how far apart, the message the buyer gets. The grace period and the pause come from P4, not from here.
- SH3 gp5 Write the refund and cancel path from `pricing.md` § Terms: who approves, how fast, how it's booked.
- SH3 gp6 Put two numbers on top: days sales outstanding (receivables over the month's revenue, times the days in the month), and the share of revenue collected inside its terms.
- SH3 gp7 Each month at SH3 mh3.1, re-run gp2 and gp6, stage the month's collection messages for the owner, and flag any account past 60 days by name.

## Output
- `<run>/sh3/getting-paid.md`: the flow, the aging, the cadence and its drafts, the failed
  payment rule, the refund path, the two numbers, and each month's re-run below them

## Exit
- `ledger` rejects an aging bucket or total that doesn't tie to the books, and either top number with no math shown
- `critic` rejects a way of getting paid with no tool, no sender or no terms, a cadence with a gap after the due date, and a retry rule that doesn't link its P4 term
- `compliance` passes every customer message and the retry and refund rules against the terms and the client's states
- nothing in the file was sent, retried or refunded by the agent
