# SH2 device: The sales playbook

Serves: `objective.md`, the short term line. Gives every stage from first touch to close a script and a number, so
the funnel's rates can be worked on stage by stage toward the short term number.
Runs in: any mode with SH2, solo or combo. Written at SH2 mh1.3f, live at mh3.1e, read at mh3.2e,
learned from at mh4.1d. Entry: `buyer.md` with a real three per vertical, `offer.md`.
Agent: writer `marketer` · checkers `critic`, `compliance` (every script and sequence)
Skills: `marketing:email-sequence` (unverified) · `small-business:outreach-composer` (unverified)
STOP: none (the client approves each script and sequence before it goes live)

## Input
- `docs/clients/<slug>/sh2/buyer.md`, `offer.md`, `capture.md`
- `discovery-addon.md` and `intake.md`: past deals and calls, the CRM history, the top reps' own words, the products sold
- [outbound-compliance.md](outbound-compliance.md)

## Do
- P1 Write one playbook per vertical that has a real three. A vertical without one waits.
- P2 Name who sells: the reps, any AI caller, any autodialer or prerecorded voice. None is a valid answer.
- P3 For each of the five stages below, write the script, the automated messages around it, when a lead moves on, and the number.
- P4 Write the top 5 to 10 objections for the vertical, each with its answer and proof.
- P5 Name the client's CRM field or workflow that holds each script and sequence, from the stack map.
- P6 Name a past client as proof only with that client's yes on record.
- P7 Write the compliance defaults this playbook runs under, as links to [outbound-compliance.md](outbound-compliance.md) sections, never copies.
- P8 At mh3.1e, load scripts into the CRM and sequences as CRM workflows, after `compliance` and the client.

## The five stages

| Stage | Script | Automated | Moves on when | Number |
|---|---|---|---|---|
| Prospecting | opener, voicemail, walk in line | sequence: touches, spacing, stop rule | the lead replies | reach to reply |
| Qualifying | need, budget, decision maker, timing, fit | opt in nurture for not ready yet | the lead qualifies | lead to qualified |
| Presenting | the demo, inspection or consult flow, with proof | a reminder before, a recap after | it happens | qualified to presented |
| Objections | the top 5 to 10, each with answer and proof | a follow up after an objection | it's answered | reason codes on every no |
| Closing | the close, the next step, the stall line | quote follow up, expiry reminder | signed | close rate, days to close |

## Output
- `docs/clients/<slug>/sh2/playbook.md`

## Exit
- Every stage has a script, an automated message, a moves on rule and a number.
- `compliance` passes every script and sequence on paper at mh1.3f, and re-passes the final version before it's live (mh3.1e).
- Consent is a tracked field on every lead the playbook touches.
- Cold outbound runs only with consent and the Do Not Call check built into the workflow.
- No compliance rule is copied in; each is a link.
