# UH0.3 The run mode

Serves: both lines in `objective.md`, by running only the super harnesses that move a line.
Runs in: every run, after UH0.2. Entry: `objective.md` agreed.
Agent: writer `scout` · checker `critic` (and `ledger` when a line is a number)
Skills: none
STOP: none (the mode is part of the proposal the client signs)

## Input
- `objective.md`, `run.md`, the UH0.1 record

## Modes

SH1, SH2 or SH3 alone, or any combination of them (decisions). Declared here, up front. Every mode
runs [UH0 discovery](uh0-discovery.md) and [UH0.7 Design](uh0.7-design.md) first, once per client; a signed client
with no run file enters at [UH0.8 Resume](uh0.8-resume.md), which marks the parts already met.

| Mode | When | Its UH0 discovery add-on | Its first own step after UH0.7 |
|---|---|---|---|
| SH1 alone | software only | SH1 mh1.1e, mh1.1f, mh1.1i | SH1 mh1.1l |
| SH2 alone | sales and marketing, no software | SH2 mh1.0 add-on | SH2 mh1.1 (mh1.0 already ran in UH0 discovery) |
| SH3 alone | the organization, no software, no campaign | SH3 mh1.0 (mh1.0a, before the proposal: it sizes SH3) | SH3 mh1.0b (mh1.0a already ran in UH0 discovery); after signing, mh1.0d and mh1 |
| Any combination (the ultra harness) | more than one | each harness's add-on | the order below |

SH4 Assurance isn't picked here: it runs once something is live or being delivered ([../sh4/README.md](../sh4/README.md) § Who gets it).

"Ultra harness" names the mode, never a price: the price is the size tier (SH1 mh1.3b).

## The order

0. A signed client with no run file: UH0.8 Resume first, then only the steps it marks owed, in
   this order, with the recurring steps it marks due running beside them.
1. UH0 discovery core and the add-ons in the mode (SH1's: mh1.1e, f, i; UH0.7 waits on mh1.1i).
2. UH0.7 Design.
3. SH1 mh1.1l and mh1.2 when SH1 runs; SH2 mh1 Sell, then SH2 mh2.1 and mh2.2 when SH2 runs
   (files only until signed; the client approves the scripts at the mh1.4 STOP and the campaign at
   the mh2.2 STOP).
4. The deal: SH2 d1 the pitch when SH2 runs, then one proposal (SH1 mh1.3) for the whole mix; with SH1
   in the mix, SH1 mh2.1 to mh2.4 next, then one contract (SH1 mh1.4) for the whole mix. With no
   SH1 in the mix, the one proposal and contract come from SH2 d2
   and d3 when SH2 runs, else from SH3 mh1.0b (`sh3/proposal.md`, `sh3/contract.md`), all
   from [../templates/contract.md](../templates/contract.md).
5. SH3's post-signature part after signing: the addendum (SH3 mh1.0d) and SH3 mh1. Its add-on
   (SH3 mh1.0a) already ran in UH0 discovery.
6. SH1 mh3, SH2 mh2.3 and mh2.4 with SH2 mh3 Train beside them, SH3 mh2. When SH1 runs, SH2 mh2.3
   waits until the first release's users are signed in and working; when those users
   only come from the launch, it waits for the system to be live instead (SH1 mh1.1l4).
7. Each closes its own mh4.
8. SH4 beside all of this, on its own dates: the check-in monthly from the day delivery starts, the rest per [its README](../sh4/README.md) § When each runs. A new ask, on the owner's yes, opens the next run at UH0.0.

## Do
- UH0.3a Pick the mode from the objective: name which line (short, long or both) each chosen harness moves. A harness that builds a tool doesn't move a line that's ongoing delivery: name who delivers it after mh4.
- UH0.3b Drop a harness that moves no line; say why in one line.
- UH0.3c Write the mode and the order into `run.md`, with the current step of each harness.
- UH0.3d Write the UH0.7 show date into `run.md`: at the SH2 mh1.4 STOP when SH2 is in the mode, else with the proposal (SH1 mh1.3 or SH3 mh1.0b3), unless the firm owner gives an earlier date ([UH0.7j](uh0.7-design.md)).

## Output
- `run.md` § Mode: the harnesses, the order, the current step of each, the UH0.7 show date

## Exit
- every chosen harness names the objective line it moves
- every harness left out has its one line why
- `run.md` shows the current step for each, with its prefix (UH0.4, SH2 mh1.1)
- a note that needs the firm owner goes in `run.md` § Open questions with a default, sorted by [rule 14](../rules.md), never only in § Mode
