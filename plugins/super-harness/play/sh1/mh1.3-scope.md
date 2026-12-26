# SH1 mh1.3 Scope and running costs

Serves: both lines in `objective.md`: the work that moves the short term line is agreed before anything
is drawn, and what it costs to run is known for the long term one.
Runs in: every mode with SH1. In a combo it covers the whole mix: SH2's asset lines as § Campaign, SH3's
size, cut list and data handling as § Team. [Full ring as support](../lanes.md) replaces it with one line on
its `requests.md` row. Entry: mh1.2 done, `plan.md` on one page.
Agent: writer `scout` · checkers `ledger` (the running costs), `critic` (scope matches the plan), `compliance` (the words, rule 47; own business, no outside client: log `n/a: own business`)
Skills: `recap`
STOP: the client agrees the scope, the cut list and the running costs with their caps (or the operator's `4go`, when the firm owner set it so: [gates](../gates.md))

## Input
- `scope.md`, `plan.md`, `verbs.md`, `migration.md` (when any), `run.md` (mode, § Open questions, the UH0.7
  show date), `directions.md` (the boards), `business.md` (what's already agreed, UH0.1a0)
- with SH3 in the mix: `<run>/sh3/intake.md` (the size, cut list and running costs, SH3 mh1.0a6), [data handling](../sh3/data-handling.md)

## Do
- mh1.3a1 List the cost drivers: software only or hardware too, hosting, database, video, image generation, API calls, data and storage.
- mh1.3a2 Price monthly running costs per service, each with its named cap or "cap unverified" and the billing URL.
- mh1.3a3 Record each running cost's evidence in `costs.md` (SH2 mh2.2 wrote it already: add to it, never a second file): the pricing page URL, the figure as read, the date read.
- mh1.3b3 Put every running cost on the client's own accounts, each with its cap, and say who pays it.
- mh1.3c1 In a combo, take SH2's asset lines into § Campaign with their running costs, and into § Team SH3's size, cut list and running costs as `operator` wrote them in `<run>/sh3/intake.md` (SH3 mh1.0a6), with data handling. Never pick them here.
- mh1.3d2 Bring every `open`, `late` and `LO` question this STOP needs from `run.md` § Open questions to it in one batch, in the [rule 48](../rules.md) shape, plus every `set aside` row that could change the scope or a promised date (rule 14).
- mh1.3d3 Write the packet in plain words with the boards and mocks as snippets ([two tracks](../design-rules.md)). Bring the UH0.7 boards to this STOP unless SH2 is in the mode (picked at SH2 mh1.4) or `run.md` has an earlier show date ([UH0.7j](../uh/uh0.7-design.md)).
- mh1.3d4 Write the STOP packet and recap ([stop recap](../uh/stop-recap.md)). It reaches an outside client only on the builder's send.
- mh1.3d5 Record the yes in `stop-mh1.3.md`: who, the date, their words. With SH3 in the mix, ask for the yes to data handling by name in the same packet.

## Output
- `costs.md` in the run folder: each running cost, its cap, who pays and its evidence
- `stop-mh1.3.md` (the package, the cut list, § Campaign and § Team in a combo, the running costs, the
  questions with their defaults) and its recap

## Exit
- the scope and the cut list match `scope.md` and `plan.md` (`critic`)
- `ledger` checks every running cost against its mh1.3a3 record (URL, figure, date), and the total foots
- every running cost has a cap or "cap unverified" with its billing URL, and names who pays it
- a starter CRM from mh1.1m appears as its own build
- with SH3 in the mix, § Team names its size, its cut list, its running costs and data handling, and the yes covers all four
- the yes is dated in `stop-mh1.3.md`, or a skip line is in `overrides.md`
- the STOP recap exists
