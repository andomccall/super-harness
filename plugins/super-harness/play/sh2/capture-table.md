# SH2 device: The capture table (no orphan lead)

Serves: `objective.md`, the short term line. Every lead the campaign earns lands somewhere with an owner and a
clock, so the capture rate in the funnel sheet is real and none of the short term number leaks.
Runs in: any mode with SH2, solo or combo. Written at SH2 mh1.3e (rows), finished at mh3.1d (first
replies and nurture, then live). Entry: `campaign.md` channels and the stack map.
Agent: writer `marketer` · checkers `critic`, `compliance` (every first reply and nurture)
Skills: `small-business:speed-to-lead` (unverified)
STOP: none (the client approves each first reply at mh3.1d)

## Input
- `docs/clients/<slug>/sh2/campaign.md` (channels, the landing page form)
- the stack map in `intake.md` (UH0 discovery, each tool); `discovery-addon.md` (the system of record)
- [outbound-compliance.md](outbound-compliance.md)

## Do
- C1 Write one row per capture point: form, call, text, DM, event card, walk in, intro, booking.
- C2 Name where it lands, by system and stage, from the stack map.
- C3 Name the owner, one person.
- C4 Set the response time in business minutes, and state the business day (its hours and time zone).
- C5 State the after hours rule: the auto reply, and when the clock starts the next business day.
- C6 Before the signature, stop at C5. At mh3.1d, draft the first reply in the client's voice.
- C7 At mh3.1d, write the nurture: only on a consent yes, the cadence, the length, and the exit (a reason code, back to the list). A lead that won't buy now goes to nurture, never deleted.
- C8 Write whether the system covers the row today (yes, partly, no) and what's missing.
- C9 Name the consent field each row writes (who said yes, to what, how, when).

## The table

| # | Capture point | Lands in (system, stage) | Owner | Response time (business min) | First reply | Nurture | Covered today |
|---|---|---|---|---|---|---|---|

## Output
- `docs/clients/<slug>/sh2/capture.md`

## Exit
- Every row has a system, an owner and a response time in minutes; none says "the inbox".
- At mh3.1d, every row has a first reply and a nurture, each passed by `compliance` and approved by the client.
- Response time is counted from the system's own timestamps, or the row says how it's counted until it can be.
- Every row that isn't covered today has its fix filed (an SH1 call item or a stack map change).
- The landing page form, if any, is a row.
