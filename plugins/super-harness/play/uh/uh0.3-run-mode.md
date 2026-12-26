# UH0.3 The run mode

Serves: both lines in `objective.md`, by running only the super harnesses that move a line.
Runs in: every run, after UH0.2. Entry: `objective.md` agreed.
Agent: writer `scout` · checker `critic` (and `ledger` when a line is a number)
Skills: none
STOP: none (the client agrees the mode inside the scope: SH1 mh1.3, SH2 mh2.2 or SH3 mh1.0b3)

## Input
- `objective.md`, `run.md`, the UH0.1 record

## Modes

SH1, SH2 or SH3 alone, or any combination of them (decisions). Declared here, up front. Every mode
runs [UH0 discovery](uh0-discovery.md) and [UH0.7 Design](uh0.7-design.md) first, once per client; work that's live,
in use or already agreed, with no run file, enters at [UH0.8 Resume](uh0.8-resume.md), which marks the parts already met.

| Mode | When | Its UH0 discovery add-on | Its first own step after UH0.7 |
|---|---|---|---|
| SH1 alone | software only | SH1 mh1.1e, mh1.1f, mh1.1i | SH1 mh1.1l |
| SH2 alone | sales and marketing, no software | SH2 mh1.0 add-on | SH2 mh1.1 (mh1.0 already ran in UH0 discovery) |
| SH3 alone | the organization, no software, no campaign | SH3 mh1.0 (mh1.0a: it sizes SH3) | SH3 mh1.0b (mh1.0a already ran in UH0 discovery); after the yes to data handling, mh1.0d and mh1 |
| Any combination (the ultra harness) | more than one | each harness's add-on | the order below |

SH4 Assurance isn't picked here: it runs once something is live or being delivered ([../sh4/README.md](../sh4/README.md) § Who gets it).

"Ultra harness" names the mode.

## The order

0. Work that's live, in use or already agreed, with no run file: UH0.8 Resume first, then only the steps it marks owed, in
   this order, with the recurring steps it marks due running beside them.
1. UH0 discovery core and the add-ons in the mode (SH1's: mh1.1e, f, i; UH0.7 waits on mh1.1i).
2. UH0.7 Design.
3. SH1 mh1.1l and mh1.2 when SH1 runs; SH2 mh1 Sell, then SH2 mh2.1 and mh2.2 when SH2 runs
   (files only until the mh2.2 yes; the client approves the scripts at the mh1.4 STOP and the campaign at
   the mh2.2 STOP).
4. With SH1: the scope yes for the whole mix (SH1 mh1.3), then SH1 mh2.1 to mh2.4, the design yes. With no
   SH1 and SH3 in the mode: SH3 mh1.0b1 to b3, its own scope and data handling yes. Once those are in, that's [the go](../glossary.md).
5. SH3's sources after the yes to data handling (SH3 mh1.0c1): the addendum (SH3 mh1.0d) and SH3 mh1. Its add-on
   (SH3 mh1.0a) already ran in UH0 discovery.
6. SH1 mh3 with SH1 mh1.4 (the Build Hub and decks) beside it, SH2 mh2.3 and mh2.4 with SH2 mh3 Train beside them, SH3 mh2. When SH1 runs, SH2 mh2.3
   waits until the first release's users are signed in and working; when those users
   only come from the launch, it waits for the system to be live instead (SH1 mh1.1l4).
7. Each closes its own mh4.
8. SH4 beside all of this, on its own dates: the check-in monthly from the day delivery starts, the rest per [its README](../sh4/README.md) § When each runs. A new ask, on the owner's yes, opens the next run at UH0.0.

## Do
- UH0.3a Pick the mode from the objective: name which line (short, long or both) each chosen harness moves. A harness that builds a tool doesn't move a line that's ongoing delivery: name who delivers it after mh4.
- UH0.3b Drop a harness that moves no line; say why in one line.
- UH0.3c Write the mode and the order into `run.md`, with the current step of each harness.
- UH0.3d Write the UH0.7 show date into `run.md`: at the SH2 mh1.4 STOP when SH2 is in the mode, else with the scope packet (SH1 mh1.3 or SH3 mh1.0b3), unless the firm owner gives an earlier date ([UH0.7j](uh0.7-design.md)).

## Output
- `run.md` § Mode: the harnesses, the order, the current step of each, the UH0.7 show date

## Exit
- every chosen harness names the objective line it moves
- every harness left out has its one line why
- `run.md` shows the current step for each, with its prefix (UH0.4, SH2 mh1.1)
- a note that needs the firm owner goes in `run.md` § Open questions with a default, sorted by [rule 14](../rules.md), never only in § Mode
