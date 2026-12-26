# SH3 Sizes

Serves: both lines of `objective.md`. Short term: the 90 day line is sized to what this company
can actually run, so it isn't missed for lack of people. Long term: the company runs the ring
itself by month 12 at the depth it bought.
Runs in: every mode with SH3. Entry: the headcount in `intake.md` § People
([UH0.5i](../uh/uh0.5-intake.md)); picked at SH3 mh1.0b1, or at SH3 mh1.0a6 with SH1 in the mix.
Agent: writer `operator` · checkers `ledger` (the count against the cutoffs), `critic` (who runs it)
Skills: none
STOP: none here; the owner agrees the size with the scope (SH1 mh1.3 or SH3 mh1.0b3)

The same ring at three depths. The cutoffs, one copy, by employees and contractors: small under 10, midsize
10 to 100, enterprise over 100.

## Input
- the headcount and its source in `<run>/intake.md` § People ([UH0.5i](../uh/uh0.5-intake.md)); `objective.md`

## Do
- SH3 sz1 Read the headcount from UH0.5i and pick the size by the cutoffs above.
- SH3 sz2 Name who runs it by person, and who holds the STOPs.
- SH3 sz3 Write the size and its depth into the scope (with SH1 in the mix, `<run>/sh3/intake.md`), with any option taken.

| Size | Who runs it | Depth |
|---|---|---|
| Small | the owner, with their own agent after Setup Code ([setup code](../uh/setup-code.md)) | mh1; mh2.2 Cadence in full; mh2.1 Governance from the confirmed org map; mh3 as a self-run close and payroll prep; mh4 once a quarter with the firm |
| Midsize | the firm runs it; the owner holds the STOPs and gates | the full ring; the firm drafts every mh3 month |
| Enterprise | the firm sets the team up, then the team runs it | the full ring, plus each team lead gets Setup Code and runs mh3 for their own seat; mh4 rolls up at the QCA |

Options, midsize and up:
- SH3 sz4 The weekly video (SH3 mh3.2h), made with the AI media pipeline
  ([../sh2/ai-media.md](../sh2/ai-media.md)) in the UH0.7 look (§ The look, [../uh/uh0.7-design.md](../uh/uh0.7-design.md)).
  Written into the scope as an option, never assumed.

## Output
- `run.md`: SH3's size, the headcount it rests on with its source, any option taken; the same
  line in the scope

## Exit
- `ledger` rejects a size that doesn't match the UH0.5i headcount against the cutoffs above, a
  headcount with no source, and a scope whose size doesn't match `run.md`
- `critic` rejects a size with no "who runs it" named by person, and the weekly video in a small
  company's scope or in any scope that doesn't list it as an option
