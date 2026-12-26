# SH2 mh2.2 Timeline and metrics

Serves: `objective.md`, both lines. Puts a date and an owner on every line and a counting tool
on every rate, so the short term number is read at 30, 60 and 90 days, not guessed at the end,
and the timeline runs through the long term date. Its STOP approves the whole plan, and it's the go
for SH2 ([glossary](../glossary.md)).
Runs in: any mode with SH2, solo or combo. Entry: mh2.1 outputs pass their Exit lines.
Agent: writer `marketer` · checkers `critic`, `ledger` (dates and targets)
Skills: `marketing:campaign-plan` · `recap` (the STOP packet and audio)
STOP: the client approves the campaign: they say yes to the STOP packet in writing.

## Input
- `docs/clients/<slug>/sh2/buyer.md`, `offer.md`, `campaign.md`, `funnel-sheet.md`, `capture.md`, `playbook.md`
- `objective.md`; `sh2/discovery-addon.md` (system of record); the stack map in `intake.md`; `stop-mh1.4.md` (the scripts and deck approved)

## Do
- mh2.2a Write the timeline by quarter: each line with an owner, a start date and an end date, through the objective date.
- mh2.2b Write the metrics: every funnel rate, the scripts' stage rates among them, becomes a metric with its instrument (the tool that counts it), the moment it's counted, its owner and its target.
- mh2.2c Mark every target with no baseline `[baseline needed]` with a named owner for getting one. Never guessed, never "assumption to test".
- mh2.2d Write the STOP packet: the one page summary (buyer, audience, offer, two finalists, the scripts and deck approved at mh1.4, campaign, capture points, funnel verdict, system of record, asset count, the training owed at mh3), the campaign's running costs from `costs.md` (each with its account, cap and who pays; no `costs.md` yet: write it here, the way [SH1 mh1.3](../sh1/mh1.3-scope.md) a1 to b3 does), the `pricing.md` card when there is one, the open questions this STOP needs from `run.md`, each with a default or why it has none, plus every `set aside` row that could change the scope or a promised date ([rule 14](../rules.md)), and what's still owed.
- mh2.2e Render the 60 second audio recap with the `recap` skill ([../uh/stop-recap.md](../uh/stop-recap.md)). Hand the packet and audio to the firm owner; they reach the client only on their send.
- mh2.2f Record the client's answer and the date in the packet. When they pick from the card, now or later, record it in `pricing.md` too (P5e).
- mh2.2g No SH1 in the mix: on the yes, move the run folder where the [glossary](../glossary.md)'s Run folder line puts it, and note it in `run.md`. Already there: say so and move nothing. With SH1 in the mix, SH1 mh2.4c4 moves it.

## Output
- `docs/clients/<slug>/sh2/timeline.md` (timeline and metrics)
- `docs/clients/<slug>/sh2/stop-mh2.2.md` and `stop-mh2.2-recap.m4a`
- `costs.md` in the run folder: the campaign's running costs, when SH1 mh1.3 hasn't written it yet
- the run folder in its place after the yes, noted in `run.md` (mh2.2g)

## Exit
- every running cost in the packet has an account, a cap or "cap unverified", and who pays (`ledger`); a price nobody has picked reads draft and holds nothing
- Every timeline line has an owner, a start and an end; every metric has an instrument, a moment, an owner and a target or `[baseline needed]` with an owner.
- The funnel sheet reaches the objective on paper, or the packet says by how much it falls short and the client approved it as is.
- Own house: the client has its own system of record for leads, per [../rules.md](../rules.md) rule 33, read from `discovery-addon.md`. None (as [UH0.4b](../uh/uh0.4-starting-point.md) counts it) goes in the packet as a gap with its fix filed.
- `costs.md` holds every running cost in the packet; with no SH1 in the mix, `run.md` says where the run folder sits after the yes.
- The recap audio is in the run folder, and the packet went to the client on your send.
- The client's yes, with its date, is in `stop-mh2.2.md`, or a skip line is in `overrides.md`.
