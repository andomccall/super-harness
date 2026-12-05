# P5 The card and the contract their buyers sign

Serves: the short term line in `objective.md`: the buyer sees the trade at a glance and signs
terms that match what they picked, the same day.
Runs in: see [README.md](README.md). Entry: P4.
Agent: writer `marketer` in SH2, `scout` in SH1 · checker `critic`, `compliance`
Skills: none
STOP: the client picks the model, rungs, prices and terms (SH2 mh1.4, or SH1 mh2.4 in SH1 go to market alone)

## Input
- `pricing.md` (P1 to P4), [../templates/customer-terms.md](../templates/customer-terms.md)

## Do
- P5a Lay out the card the way a ride app does: one line per rung (name, what you get, the trade, the price), Standard marked as the pick, then the add-ons, Priority and the custom route.
- P5b Fill `customer-terms.md` from the template: keep the modules that match the P2 model and the P4 terms, delete the rest.
- P5c Fill every bracket from `pricing.md`; a bracket with no source stays [CLIENT: ...].
- P5d Add the card to the STOP packet with the open questions on price and terms, each with its default.
- P5e After the client's pick, record it word for word with the date, and clear every draft mark it covers.

## Output
- `pricing.md` § Card
- `customer-terms.md` in the run folder

## Exit
- the card has one line per rung, Standard marked
- `customer-terms.md` keeps only the modules for the picked model and terms; no other module's text remains
- every bracket is filled with a source or marked [CLIENT: ...]
- `compliance` reported every [terms-compliance.md](terms-compliance.md) rule against the filled contract, for each state: pass, or the change it needs
- P5e is closed by the STOP's own step (SH2 mh1.4 or SH1 mh2.4), never by the step that called the module
