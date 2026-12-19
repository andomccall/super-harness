# SH2: Sales and marketing

Loop: UH1 Win and build ([index](../README.md)), with SH1.

The index. Takes a client from "who is this for" to a paid, shipped, referred engagement, then
edits its own templates. Every step file follows `../step-template.md`; labels and the
`[CLIENT: ...]` and `[FIRM: ...]` marks are defined once in [../glossary.md](../glossary.md).
Two parties in every run: **the buyer** signs and pays, **the audience** is who the campaign
reaches. mh2 sells to the buyer; the funnel is the audience's.

## Before SH2: the shared steps, once per client

| Label | Step | File |
|---|---|---|
| UH0.0 to UH0.3 | Profile, CRM record, objective, run mode | [../uh/uh0.1-crm.md](../uh/uh0.1-crm.md), [../uh/uh0.2-objective.md](../uh/uh0.2-objective.md), [../uh/uh0.3-run-mode.md](../uh/uh0.3-run-mode.md) |
| UH0 discovery | Discovery core: starting point, intake, interview, stack map, counts, people | [../uh/uh0-discovery.md](../uh/uh0-discovery.md) |
| SH2 mh1.0 | SH2's add-on to UH0 discovery: buyer and audience inputs, past deals, channels, competitors, system of record | [mh1.0-discovery-addon.md](mh1.0-discovery-addon.md) |
| UH0.7 | Design: the one picked look every SH2 asset uses | [../uh/uh0.7-design.md](../uh/uh0.7-design.md) |

## Run modes

- **Any mode with SH2**, solo or combo: the UH0 Front door (UH0.0 to UH0.7, or UH0.8 Resume for a signed client with no run file) runs once for the client; mh1.0
  runs whenever SH2 is in the mix. A client who adds SH2 later runs only mh1.0.
- **One proposal, one contract.** SH2 alone: mh2.2 and mh2.3 write `sh2/proposal.md` and
  `sh2/contract.md`. With SH1 in the mix: SH1 mh1.3 and mh1.4 write the run's one
  `proposal.md` and `contract.md`, and SH2 adds its lines under § Campaign. Every later SH2
  step reads "the proposal" and "the contract" as whichever of these the run has.
- **Price:** one copy only, [../sh1/mh1.3-proposal.md](../sh1/mh1.3-proposal.md) mh1.3b, a flat
  monthly rate by company size. No SH2 file states a firm figure. The client's own price
  for its offer lives in `pricing.md` ([../price/README.md](../price/README.md)) and its terms in `customer-terms.md`.
- **One look:** SH2 never runs its own design pick; every asset uses the UH0.7 pick.
- **Words first:** `marketer` writes every piece's words for one avatar before `design` lays it out ([../rules.md](../rules.md) rule 46, [../design-rules.md](../design-rules.md) § Words first).
- **Legal read:** `compliance` reads the words before design or sending; what it can't settle goes to the owner, never onto the piece ([../rules.md](../rules.md) rule 47).
- **Open items:** one place, `run.md` § Open questions ([../rules.md](../rules.md) rule 14).
- **Skipping a STOP:** one line in the run's `overrides.md` ([../uh/overrides.md](../uh/overrides.md)).
  No line, no skip. Every STOP ships the recap ([../uh/stop-recap.md](../uh/stop-recap.md)); a
  client STOP's packet and audio reach the client only on your send.
- **Nothing outbound** leaves a step without its owner's yes in chat
  ([../gates.md](../gates.md)). Outbound rules: [outbound-compliance.md](outbound-compliance.md).

## The steps

| Label | Step | STOP |
|---|---|---|
| mh1.0 | [Discovery add-on](mh1.0-discovery-addon.md) | |
| mh1.1 | [Buyer and audience](mh1.1-buyer-audience.md) | |
| mh1.2 | [Offer and message](mh1.2-offer-message.md) | |
| mh1.3 | [Campaign](mh1.3-campaign.md) | |
| mh1.4 | [Timeline and metrics](mh1.4-timeline-metrics.md) | client approves the campaign |
| mh2.1 | [Pitch](mh2.1-pitch.md) | |
| mh2.2 | [Proposal](mh2.2-proposal.md) (SH2 alone) | the firm owner sets price and terms |
| mh2.3 | [Contract](mh2.3-contract.md) (SH2 alone) | client signs |
| mh2.4 | [Payment and hand-off](mh2.4-payment.md) | |
| mh3.1 | [Deliver](mh3.1-deliver.md) | |
| mh3.2 | [Follow up](mh3.2-follow-up.md) | |
| mh3.3 | [Testimonial and reviews](mh3.3-testimonial-reviews.md) | client approves anything public |
| mh3.4 | [Referral](mh3.4-referral.md) | |
| mh4.1 | [Results](mh4.1-results.md) | |
| mh4.2 | [Fail points](mh4.2-fail-points.md) | |
| mh4.3 | [Root cause](mh4.3-root-cause.md) | |
| mh4.4 | [Template edits](mh4.4-template-edits.md) | the firm owner approves the diffs |

## The devices (one file each, linked from the steps that use them)

| Device | Written | Live or read |
|---|---|---|
| [Funnel sheet](funnel-sheet.md) | mh1.3d | mh3.2, mh4.1 |
| [Capture table](capture-table.md) (no orphan lead) | mh1.3e | mh3.1d |
| [Sales playbook](sales-playbook.md) | mh1.3f | mh3.1e, mh3.2e, mh4.1d |
| [Outbound compliance](outbound-compliance.md) | the one copy | every outbound line |
| [Ask ledger](ask-ledger.md) | mh3.3a | mh3.3, mh3.4, mh4.1 |
| [Buyer renewals](buyer-renewals.md) | mh3.2g | the client's CRM, every month after |
| [AI media](ai-media.md) | mh3.1b | SH3 weekly video |
| [Scoreboard](scoreboard.md) | mh4.1c | every SH2 run |

Writer `marketer` unless a step says otherwise; checkers `critic`, `ledger` (numbers),
`compliance` (outbound, and the words of every outward piece); code to `review` plus `/code-review`. Outputs: `docs/clients/<slug>/sh2/`.
