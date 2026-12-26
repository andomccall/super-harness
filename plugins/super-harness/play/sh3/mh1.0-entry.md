# SH3 mh1.0 Entry: SH3's add-on to UH0 discovery

Serves: both lines of `objective.md`. Short term: SH3 starts from the org, money, compliance and
meeting facts the 90 day line rests on, asked once, with the owner's yes to how their records are handled. Long
term: every later SH3 number (OMI, close, payroll, filings) traces back to an answer recorded here.
Runs in: any mode with SH3. A client who adds SH3 later runs only this add-on; the UH0 discovery core is
never rerun. Entry: the UH0 discovery core done ([uh0-discovery.md](../uh/uh0-discovery.md)), and
`run.md` names SH3 in its mode (UH0.3).
Agent: writer `operator` · checkers `critic` (the add-on, the scope), `ledger` (running costs,
the size), `compliance` (data handling, the packet's words)
Skills: `discovery` (Phase 1, 1b) · `recap` (an SH1 mh1.3 yes covers SH3: log `n/a: SH1 mh1.3 covers SH3`)
STOP: mh1.0b3, only when no SH1 mh1.3 yes covers SH3: the client owner agrees the scope, the size, the running costs and data handling, in one packet

The UH0 discovery core already holds the code, docs, calls, live systems, the stack map (books, payroll
and HR tools included), the data counts, the people and the interview
([uh0.5-intake.md](../uh/uh0.5-intake.md), [uh0.6-interview.md](../uh/uh0.6-interview.md)). This step asks only what SH3 needs beyond it.
The second half, after the yes to data handling (sources, the addendum, the dry run, connectors, the routine host) is
[mh1.0d-addendum.md](mh1.0d-addendum.md).

## Input
- `<run>/run.md`, `<run>/objective.md`, the CRM record ([UH0.1](../uh/uh0.1-crm.md))
- the UH0 discovery core's files: `<run>/starting-point.md`, `intake.md` (the stack map), `interview.md`
  ([uh0-discovery.md](../uh/uh0-discovery.md))
- the company's mod, `docs/sh/<slug>.md`, made at [UH0.1g](../uh/uh0.1-crm.md)
- with SH1 in the mix, from mh1.0c on: `stop-mh1.3.md` (its § Team); mh1.0a runs before it exists

## Do
Ask nothing the UH0 discovery core answers; cite it by path. Ask for nothing sensitive before the yes to data handling (mh1.0c1):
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
- SH3 mh1.0a6 With SH1 in the mix, `operator` picks the size here, before the SH1 mh1.3 packet: run [sizes](sizes.md) sz1 to sz3, then
  write the size, the cut list and what SH3 costs to run into `<run>/sh3/intake.md`. SH1 mh1.3c1 copies them into § Team.

When no SH1 mh1.3 yes covers SH3 (alone, with SH2, or added later); otherwise SH1 mh1.3 carries all of it: skip to mh1.0c.
- SH3 mh1.0b1 Pick the size from the headcount in `intake.md` § People ([UH0.5i](../uh/uh0.5-intake.md), [sizes.md](sizes.md)).
- SH3 mh1.0b2 Write `<run>/sh3/scope.md`: the size, the cut list, the running costs on the owner's own accounts with their caps
  and who pays.
- SH3 mh1.0b3 Write the one STOP packet and recap ([stop recap](../uh/stop-recap.md)): the scope, the size, the running costs, and in
  plain words how their records are kept ([data-handling.md](data-handling.md)) and what always needs their yes ([SH3's gates](README.md#sh3s-gates)). With them,
  every open question this yes needs and every `set aside` row that could change the scope or a promised date ([rule 14](../rules.md)). The owner agrees
  them. It reaches an outside client only on your send.

Every mode:
- SH3 mh1.0c1 Record the owner's dated yes to data handling in `run.md`, in their words. A yes to the mh1.0b3 or SH1 mh1.3 packet that
  asked it by name counts. None on record: ask it now, alone, in one line; nothing in
  [mh1.0d-addendum.md](mh1.0d-addendum.md) goes out until it's in.
- SH3 mh1.0c3 Write SH3's size and current step (`SH3 mh1.0d`) into `run.md`.
- SH3 mh1.0c4 Move the run folder where the [glossary](../glossary.md)'s Run folder line puts it
  (`sh3/` only when [data handling](data-handling.md) dh2 allows), and note the move in `run.md`. Already there:
  say so and move nothing.

## Output
- `<run>/sh3/intake.md`: the add-on's answers, each beside the UH0 discovery core file it builds on;
  with SH1 in the mix, the size, the cut list and the running costs too (mh1.0a6)
- with mh1.0b: `<run>/sh3/scope.md`, `stop-mh1.0b3.md` and its recap (`stop-mh1.0b3-recap.m4a`)
- `run.md`: SH3's size, the yes to data handling, § Open questions, the current step

## Exit
- `critic` rejects an add-on question the UH0 discovery core already answers, a seat with no reporting
  line, a ladder that is neither the company's own nor "none", and a scope with no size, cut
  list or running costs
- `ledger` rejects a running cost with no source, cap or payer, and a size that doesn't match the UH0.5i headcount against [sizes.md](sizes.md)
- `compliance` rejects a packet that doesn't say in plain words how records are kept, and any sensitive value
  asked for before the dated yes to data handling
- with mh1.0b: the packet ships a recap that matches it; one that reached an outside client without your send fails
