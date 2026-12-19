# SH3 mh1.0 Entry: SH3's add-on to UH0 discovery

Serves: both lines of `objective.md`. Short term: SH3 starts from the org, money, compliance and
meeting facts the 90 day line rests on, asked once, under a contract that covers them. Long
term: every later SH3 number (OMI, close, payroll, filings) traces back to an answer recorded here.
Runs in: any mode with SH3. A client who adds SH3 later runs only this add-on; the UH0 discovery core is
never rerun. Entry: the UH0 discovery core done ([uh0-discovery.md](../uh/uh0-discovery.md)), and
`run.md` names SH3 in its mode (UH0.3).
Agent: writer `operator` · checkers `critic` (the add-on, the scope), `ledger` (price math,
the size), `compliance` (the data handling clause, the proposal's words)
Skills: `discovery` (Phase 1, 1b) · `crm-setup` (phase moves) · `recap`
STOP: alone only, two: the builder confirms the tier and the term (mh1.0b3), then the client owner signs (mh1.0b5)

The UH0 discovery core already holds the code, docs, calls, live systems, the stack map (books, payroll
and HR tools included), the data counts, the people and the interview
([uh0.5-intake.md](../uh/uh0.5-intake.md), [uh0.6-interview.md](../uh/uh0.6-interview.md)). This step asks only what SH3 needs beyond it.
The post-signature half (sources, the addendum, the dry run, connectors, the routine host) is
[mh1.0d-addendum.md](mh1.0d-addendum.md).

## Input
- `<run>/run.md`, `<run>/objective.md`, the CRM record ([UH0.1](../uh/uh0.1-crm.md))
- the UH0 discovery core's files: `<run>/starting-point.md`, `intake.md` (the stack map), `interview.md`
  ([uh0-discovery.md](../uh/uh0-discovery.md))
- the company's mod, `docs/sh/<slug>.md`, made at [UH0.1g](../uh/uh0.1-crm.md)
- in a combo: the one proposal and the one contract (SH1 mh1.3 and mh1.4 when SH1 runs, else
  SH2 mh2.2 and mh2.3)

## Do
Ask nothing the UH0 discovery core answers; cite it by path. Ask for nothing sensitive before a signature:
no pay values, no statements, no IDs.
- SH3 mh1.0a1 The org: every seat and role, who each reports to, full time, part time or
  contractor, and the company's own ladder, or "none".
- SH3 mh1.0a2 The money picture: where the books are kept and who keeps them, the revenue
  lines, the payroll provider and its pay periods, who files tax. Name each tool from the core's
  stack map; ask only what it doesn't say.
- SH3 mh1.0a3 The compliance picture: every state and town the company operates and employs
  in, the licenses it holds, the filings it makes and who makes each one.
- SH3 mh1.0a4 The meetings that run today: each one's rhythm, length, owner and attendees, or
  "none".
- SH3 mh1.0a5 Write every open answer to `run.md` § Open questions, each with a default.

Alone only. In a combo, the one proposal carries SH3 (scope, size, price); skip to mh1.0c.
- SH3 mh1.0b1 Pick the size from the headcount in `intake.md` § People ([UH0.5i](../uh/uh0.5-intake.md), [sizes.md](sizes.md)).
- SH3 mh1.0b2 Write `<run>/sh3/scope.md`: the size, the term from SH1 mh1.3b2, the cut list, the
  running costs with their caps.
- SH3 mh1.0b3 Price it from [SH1 mh1.3b](../sh1/mh1.3-proposal.md) only: the size tier, the one
  copy of the price. Write the STOP packet and recap ([stop recap](../uh/stop-recap.md)); the
  builder confirms the tier and the term.
- SH3 mh1.0b4 Write `<run>/sh3/proposal.md`, then `<run>/sh3/contract.md` from the
  [contract template](../templates/contract.md), naming SH3, [data-handling.md](data-handling.md)
  and [SH3's gates](README.md#sh3s-gates). Move the CRM phase to Proposal sent, then Contract
  sent, as each goes out on your send.
- SH3 mh1.0b5 Write the signature STOP packet and recap; the client owner signs. The packet
  reaches the client only on your send.

Every mode:
- SH3 mh1.0c1 Check that the signed contract names SH3 and its data handling. If it doesn't (a
  combo signed for SH1 alone), draft `<run>/sh3/amendment.md`; nothing in
  [mh1.0d-addendum.md](mh1.0d-addendum.md) goes out until it's signed.
- SH3 mh1.0c2 Move the CRM phase to Contract signed, with the date.
- SH3 mh1.0c3 Write SH3's size and current step (`SH3 mh1.0d`) into `run.md`.
- SH3 mh1.0c4 Move the run folder where the [glossary](../glossary.md)'s Run folder line puts it
  (`sh3/` only when [data handling](data-handling.md) dh2 allows), and note the move in `run.md`.

## Output
- `<run>/sh3/intake.md`: the add-on's answers, each beside the UH0 discovery core file it builds on
- alone: `<run>/sh3/scope.md`, `proposal.md`, `contract.md`; `stop-mh1.0b3.md` and
  `stop-mh1.0b5.md`, each with its recap (`stop-mh1.0b3-recap.m4a`, `stop-mh1.0b5-recap.m4a`)
- `<run>/sh3/amendment.md`, when mh1.0c1 needs one
- `run.md`: SH3's size, § Open questions, the current step; the CRM phase moved

## Exit
- `critic` rejects an add-on question the UH0 discovery core already answers, a seat with no reporting
  line, a ladder that is neither the company's own nor "none", and a scope with no size, cut
  list or running costs (alone)
- `ledger` rejects a price that doesn't match SH1 mh1.3b, a second price anywhere in `sh3/`,
  and a size that doesn't match the UH0.5i headcount against [sizes.md](sizes.md)
- `compliance` rejects a contract with no SH3 data handling clause, and any sensitive value
  asked for before the signature date
- alone: the price STOP and the signature STOP each ship a packet and a recap that matches it;
  a packet that reached the client without your send fails
- the CRM phase doesn't match the contract's state
