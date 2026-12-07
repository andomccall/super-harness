# SH3 mh2.1 Governance

Serves: both lines of `objective.md`. Short term: every action the 90 day line depends
on has exactly one owner, so nothing stalls between two people. Long term: leaders get full
autonomy inside a clear boundary, so the company can grow toward the 12 month line without the
owner in every decision.
Runs in: every mode with SH3. Numbered first by its letter; the work starts with Cadence (SH3
mh2.2), and the day-one org chart (SH3 mh1.1) is Governance's baseline until the bar opens. Entry: the OMI bar opens for the second letter ([omi.md](omi.md),
omi5), logged in the MIC decision log.
Agent: writer `operator` · checkers `critic` (owners, boundaries), `ledger` (the score)
Skills: `omi-score`
STOP: none counted. The owner confirms the governance table when G1 to G3 are met (mh2.1f)

The second letter in. It starts from the org map the owner confirmed at SH3 mh1.4 and finishes
from what the Cadence meetings surface.

## Input
- `<run>/sh3/org-map.md` and its flag list; `logs/governance-gaps.md` from SH3 mh2.2e
- the stack map; the company's mod

## Do
- SH3 mh2.1a Take the confirmed org map as the baseline chart, then correct it until it matches
  the people who actually work there today.
- SH3 mh2.1b Write every role: what it decides, and where its governance ends, by level. Ask
  each leader the test question: where does your governance end? Inside the answer they get
  full autonomy.
- SH3 mh2.1c Give each recurring action from the org map and the gap log exactly one owner.
  One owner holds the governance even when several people do the work.
- SH3 mh2.1d Give each SOP, contract template, playbook and folder of record exactly one owner.
- SH3 mh2.1e Give each system on the stack map its admin owner and who can grant access.
- SH3 mh2.1f Put it all in one governance table: item, type (role, workflow, document, login),
  owner, who executes, who's informed, where their governance ends. When G1 to G3 are met, the
  owner confirms the table at the next WTH or MIC, logged in that meeting's decision log with
  the date, with a recap ([stop recap](../uh/stop-recap.md)). This doesn't wait for the next
  letter's bar; SH3 mh2.3 doesn't start before it.
- SH3 mh2.1g Resolve every new gap the meetings log the same way, and re-score at every MIC.
- SH3 mh2.1h Start the [SOP library](sop-library.md) from the governance table: rank the recurring actions and write the first SOPs (sop1 to sop4).
- SH3 mh2.1i For a client that delivers a service, write its [delivery checklists](delivery-checklists.md) dc1 to dc6 from the SOP library.

## Checklist
Scored by [omi.md](omi.md); this is also the done-when.
- G1 an org chart that matches the people
- G2 every role says what it decides and where its governance ends
- G3 every workflow, document and login on the stack map with exactly one owner

## Output
- `<run>/sh3/delivery-checklists.md` (SH3 mh2.1i, service businesses)
- `<run>/sh3/sop-library.md` (SH3 mh2.1h)
- `<run>/sh3/governance.md`: the chart, the roles, the governance table, the score line
- the confirmation line in the meeting's decision log
- the STOP packet, `stop-mh2.1f.md`, and its recap ([stop recap](../uh/stop-recap.md))
- call items to SH1 with a lane for any software the table needs (a governance view)

## Exit
- a service business has a delivery checklist per service that passes its own Exit lines
- the SOP library lists every recurring action, ranked, and its written SOPs pass its Exit lines
- `critic` rejects a governance item with zero or two owners, a login with no admin owner, a
  role with no boundary, a flag or gap left open with no row, and an owner confirmation logged
  before G1 to G3 were met
- `ledger` rejects per [omi.md](omi.md)
