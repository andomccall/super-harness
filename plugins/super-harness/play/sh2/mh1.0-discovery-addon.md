# SH2 mh1.0 Discovery add-on

Serves: `objective.md`, both lines. Adds only what the UH0 discovery core doesn't cover and the funnel
needs: real past deals give the rates that prove the short term number, and the channels and
reach size the long term one.
Runs in: any mode with SH2, solo or combo. A client who adds SH2 later runs only this add-on.
Entry: the UH0 discovery core done ([../uh/uh0-discovery.md](../uh/uh0-discovery.md)).
Agent: writer `marketer` · checker `critic`
Skills: `discovery` (Phase 1, the data count) · `marketing:competitive-brief`
STOP: none

## Input
- `docs/clients/<slug>/run.md`, `objective.md`
- `intake.md` ([../uh/uh0.5-intake.md](../uh/uh0.5-intake.md)) and `interview.md`
  ([../uh/uh0.6-interview.md](../uh/uh0.6-interview.md)): the stack map, counts, people
- the CRM record and its call notes or transcripts (in the CRM)
- the client's site and public channels; the company mod `docs/sh/<slug>.md` if one exists

## Do
- mh1.0a Read `intake.md` and `interview.md` first. Write nothing here the core already holds; link it.
- mh1.0b Write the buyer inputs from the call notes: who decides, who pays, who else has a say, the trigger that makes them buy now.
- mh1.0c Write the audience inputs: who the client sells to today, in the client's own words, with the source of each line.
- mh1.0d Write the past deals: every real sales conversation the client can show, one row each, with who, the first contact date, each stage reached (replied, called, proposal delivered, decided) with its date, and the outcome (won, lost with reason, open).
- mh1.0e Write the channels and reach: each channel the client owns or can use (list, followers, attendance, referral partners, ad budget), its real size, its source and date.
- mh1.0f Add the gap column to the UH0.0h competitor table (what each misses that the client covers), each with a source and date; never a second list.
- mh1.0g Write the system of record for leads: the tool the client manages leads in today, its owner and login holder, or "none" (as [UH0.4b](../uh/uh0.4-starting-point.md) counts it).
- mh1.0h Write the offer inputs the core lacks: past results, and the count `objective.md` is measured in, with how the client counts it today.
- mh1.0i Mark any count without a source `[baseline needed]` with a named owner.
- mh1.0j Add every open item to `run.md` § Open questions ([questions.md](../questions.md) § Tables), its Who column `client` or `owner`.

## Output
- `docs/clients/<slug>/sh2/discovery-addon.md` (buyer inputs, audience inputs, past deals,
  channels and reach, competitors, system of record, offer inputs)
- new rows in `run.md` § Open questions

## Exit
- No section repeats what `intake.md` or `interview.md` holds; each links it instead.
- Every past deal row has dates per stage and an outcome, or sits under `[baseline needed]` with an owner.
- Every channel has a real size with a source and date, or `[baseline needed]` with an owner.
- Every competitor line has a source and a date.
- The system of record section names a tool or "none", an owner and a login holder (mh2.2 checks it).
- No claim about the audience is made here beyond the client's words; that's mh1.1.
