# SH3 Sizes

Serves: both lines of `objective.md`. Short term: the 90 day line is sized to what this company
can actually run, so it isn't missed for lack of people. Long term: the company runs the ring
itself by month 12 at the depth it bought.
Runs in: every mode with SH3. Entry: the seat count from the add-on (SH3 mh1.0a1); picked at
SH3 mh1.0b1 alone, or read from the combo's one proposal.
Agent: writer `operator` · checkers `ledger` (the count against the cutoffs), `critic` (who runs it)
Skills: none
STOP: none here; the size is part of the contract the client signs

The same ring at three depths. The headcount cutoffs below also set the price tier, a flat
monthly rate by size: [SH1 mh1.3b](../sh1/mh1.3-proposal.md), the one copy of the price.

## Input
- the seat count from `<run>/sh3/intake.md` (or the UH0 discovery core's people list); `objective.md`

## Do
- SH3 sz1 Count the people (employees and contractors, not AI agents) and pick the size by the
  cutoffs.
- SH3 sz2 Name who runs it by person, and who holds the STOPs.
- SH3 sz3 Write the size and its depth into the scope and the contract, with any option taken.

| Size | Headcount, [FIRM] default | Who runs it | Depth |
|---|---|---|---|
| Small | under 10 people | the owner, with their own agent after Setup Code ([setup code](../uh/setup-code.md)) | mh1; mh2.1 Cadence in full; mh2.2 Governance from the confirmed org map; mh3 as a self-run close and payroll prep; mh4 once a quarter with the firm |
| Midsize | 10 to 100 people | the firm runs it; the owner holds the STOPs and gates | the full ring; the firm drafts every mh3 month |
| Enterprise | over 100 people | the firm sets the team up, then the team runs it | the full ring, plus each team lead gets Setup Code and runs mh3 for their own seat; mh4 rolls up at the QCA |

Options, midsize and up:
- SH3 sz4 The weekly video (SH3 mh3.2h), made with the AI media pipeline
  ([../sh2/ai-media.md](../sh2/ai-media.md)) in the UH0.7 look ([../uh/uh0.7-design.md](../uh/uh0.7-design.md)).
  Written into the scope as an option, never assumed.

## Output
- `run.md`: SH3's size, the headcount it rests on with its source, any option taken; the same
  line in the scope and the contract

## Exit
- `ledger` rejects a size that doesn't match the headcount against the cutoffs, a headcount with
  no source, and a contract whose size doesn't match `run.md`
- `critic` rejects a size with no "who runs it" named by person, and the weekly video in a small
  company's scope or in any scope that doesn't list it as an option
