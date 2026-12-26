# SH3 mh1.4 OMI baseline

Serves: both lines of `objective.md`. Short term: the owner sees the gap in one number
and knows which letter goes in first. Long term: every quarter's re-score (SH3 mh4.1) is read
against this, so progress toward the 12 month line is measured, not described.
Runs in: every mode with SH3. Entry: SH3 mh1.1 to mh1.3 written and checked.
Agent: writer `operator` · checkers `ledger` (the score), `critic` (the evidence, the packet)
Skills: `omi-score` · `recap`
STOP: the client owner confirms the baseline is true

## Input
- `<run>/sh3/org-map.md`, `money-map.md`, `compliance-map.md`, `compliance-calendar.md`
- the four checklists in the mh2 step files; the rule in [omi.md](omi.md)

## Do
- SH3 mh1.4a Score each letter against its checklist with `omi-score`, with the evidence path
  for every item and "none found" where there is none.
- SH3 mh1.4b Record all four letters to show the gap. Start the OMI as the Cadence score
  alone ([omi.md](omi.md), omi4).
- SH3 mh1.4c Write what the gap says in one paragraph: what's in place, what's missing, the
  fastest items to close.
- SH3 mh1.4d Write the STOP packet: what was built against the play, drift and skips, the
  open questions this STOP needs from `run.md` § Open questions in one batch, each with a default or
  why it has none, and the one decision.
  The packet reaches the owner only on your send.
- SH3 mh1.4e Render the recap ([stop recap](../uh/stop-recap.md)).
- SH3 mh1.4f On the owner's answers, fold each into its map with "<owner>, <date>", re-score,
  and close the packet with the date.

## Output
- `<run>/sh3/omi-baseline.md`: each letter's items, met or not, with evidence; the score line
- `<run>/sh3/stop-mh1.4.md` and `stop-mh1.4-recap.m4a`
- `run.md`: SH3's current step moved to `SH3 mh2.2`

## Exit
- `ledger` rejects per [omi.md](omi.md), and any score that changed after the answers without
  a re-count
- `critic` rejects an item scored met with no evidence, a packet missing an open question this
  STOP needs, or giving one no default and no reason, and a recap that doesn't match the packet
- the owner's yes, in chat, dated in the packet; no override line, no skip
