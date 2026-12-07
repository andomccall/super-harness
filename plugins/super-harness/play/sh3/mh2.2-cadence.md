# SH3 mh2.2 Cadence

Serves: both lines of `objective.md`. Short term: the 90 day line gets read at a WTH
every week and a MIC every month, with a decision each time. Long term: the QCA and ASR keep
the 12 month line on the calendar until it's met.
Runs in: every mode with SH3. C5 (WTH held each of the last 4 weeks) can't pass before the
fourth week. Entry: SH3 mh1.4 confirmed.
Agent: writer `operator` · checkers `critic` (agendas, decisions), `ledger` (the score)
Skills: `omi-score`
STOP: none; every invite is a gate (it goes out as the owner, on their send)

The first GCCO letter installed, always ([omi.md](omi.md), omi1). Once people meet on a rhythm,
every "who owns this?" surfaces on its own and goes to Governance.

## Input
- `<run>/sh3/omi-baseline.md`, `org-map.md`; the calendar read (addendum A13) if granted
- the meetings that run today (`<run>/sh3/intake.md`, SH3 mh1.0a4)
- the owner's answers on meeting days, times and owners

## Do
Every meeting has a fixed length, an agenda, an owner, who attends, and the one decision it
exists to make. A meeting with no decision to make is cut. Nobody attends a meeting they add
nothing to.
- SH3 mh2.2a WTH, Weekly Town Hall: weekly, the week's numbers against plan and the blockers on
  the year's target. Draft the recurring invite and agenda; hold the first one.
- SH3 mh2.2b MIC, Monthly Initiative Checkpoint: one fixed day a month (the last Thursday unless
  the owner names another). The closed month and pace against the year, both funnels side by
  side ([mic-page.md](mic-page.md)). Draft the invite, the agenda, the MIC page template.
  SH3 mh3 starts the month the first MIC is held.
- SH3 mh2.2c QCA, Quarterly Capabilities Assessment: each quarter, what the team can and can't do
  yet, the quarter's reset and theme. SH3 mh4 reports here. Book the date, write the agenda.
- SH3 mh2.2d ASR, Annual Strategy Review: once a year, rewrites the plan. Book the date, write
  the agenda.
- SH3 mh2.2e Keep a decision log for each meeting. Log every "who owns this?" a meeting raises
  as a governance gap, numbered, for SH3 mh2.1 to resolve.
- SH3 mh2.2f Ask the owner to name the other meetings the company runs or needs (a finance
  meeting, a partner meeting, a team's own MIC). Give each an agenda, an owner and a decision,
  and put every meeting's date for the year on one calendar by team. An owner who names none
  writes "none", and C11 is met by the calendar of the four.
- SH3 mh2.2g Score Cadence against the checklist at every MIC; when the OMI bar opens, start
  SH3 mh2.1.

## Checklist
Scored by [omi.md](omi.md); this is also the done-when.
- C1 to C4: WTH, MIC, QCA and ASR each on the calendar with an agenda, an owner and a decision;
  QCA and ASR held once their date has passed
- C5 WTH held each of the last 4 weeks · C6 MIC held last month
- C7 to C10: a decision log for each of the four meetings
- C11 the owner's list of other meetings (or "none"), each with an agenda, an owner and a
  decision, all on one year calendar

## Output
- `<run>/sh3/cadence.md`: the four meetings and the other meetings list, each with length,
  agenda, owner, attendees, decision; the year calendar; the score line
- `<run>/sh3/logs/<meeting>.md`: one decision log each; `logs/governance-gaps.md`
- drafted invites in the run folder, for the owner to send

## Exit
- `critic` rejects a meeting with no decision, an agenda with no owner, an invite sent by
  `operator`, a governance gap logged with no number, and a C11 with neither a list nor "none"
- `ledger` rejects per [omi.md](omi.md)
