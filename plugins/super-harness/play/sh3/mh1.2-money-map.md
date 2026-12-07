# SH3 mh1.2 Money map

Serves: both lines of `objective.md`. Short term: any money line in the 90 day objective
has a sourced baseline, not a guess. Long term: the year's target (SH3 mh2.4) and every hire
(SH3 mh4.1c) are set against real margin, burn and runway.
Runs in: every mode with SH3. Entry: SH3 mh1.0 done; addendum A1, A2, A11 and A12 in hand or
marked open.
Agent: writer `operator` · checker `ledger`
Skills: `small-business:cash-flow-snapshot`, `small-business:business-pulse`,
`small-business:month-end-prep` (each unverified until SH3 mh1.0f)
STOP: none (the owner confirms it with the baseline at SH3 mh1.4)

## Input
- the books or their exports (A2), bank statements (A1), agreements (A11), subscription bills
  (A12), each from the client's storage or `<run>/sh3/sources/`
- the UH0 discovery core's stack map and its cost column; the money picture in `<run>/sh3/intake.md`

## Do
- SH3 mh1.2a Write the last 12 months from the books: revenue by line, gross margin, the top
  costs, payroll as a share of revenue. When the books are the payment processor plus the bank,
  say so and close from those.
- SH3 mh1.2b Write burn and runway: monthly burn, runway in weeks, receivables over 60 days,
  debt and its terms. The cash balance itself stays in the source ([data-handling.md](data-handling.md), dh5).
- SH3 mh1.2c List every recurring subscription with its monthly cost, checking the stack map's
  cost column against the statement lines.
- SH3 mh1.2d Cite every number by source path and date. A number with no source reads
  `[source needed: A#]` and stays out of every total.
- SH3 mh1.2e Run the named skills only once they pass the dry run; until then `operator` does
  the arithmetic by hand and shows it.
- SH3 mh1.2f Map how the client gets paid ([getting paid](getting-paid.md) gp1 to gp6) and write the unit economics baseline ([unit economics](unit-economics.md) ue1 to ue6).

- SH3 mh1.2g Map the [vendors](vendors.md) (vd1 to vd4), or write "no vendors".
## Output
- `<run>/sh3/vendors.md` (SH3 mh1.2g)
- `<run>/sh3/getting-paid.md` and `<run>/sh3/unit-economics.md` (SH3 mh1.2f)
- `<run>/sh3/money-map.md`: the 12 months, burn and runway, receivables, debt, subscriptions,
  each figure with its source
- `run.md` § Open questions: every missing source, with which addendum item closes it

## Exit
- `vendors.md` passes its own Exit lines, or says "no vendors"
- `getting-paid.md` and `unit-economics.md` pass their own Exit lines
- `ledger` rejects a figure that doesn't tie to its source, a total that doesn't foot, a runway
  that doesn't match cash over burn in the source, a subscription total that differs from the
  statement lines, a bank balance, account number or person's pay in the file, and any
  `sources/` path in a commit
