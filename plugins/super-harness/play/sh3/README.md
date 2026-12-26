# SH3: the Team and scale super harness

Loop: UH2 Scale ([index](../README.md)), with [SH4](../sh4/README.md), whose quarterly company stack check is this harness's mh4.1g.

SH3 runs the company that carries the build and the customers: GCCO (Governance, Cadence,
Compensation, Objectives and key results), money, compliance, people, the client's pipeline.
Index only. Shared rules: [rules](../rules.md), [gates](../gates.md), [glossary](../glossary.md).

## The order, every mode

| Step | What it settles | File |
|---|---|---|
| UH0.0 to UH0.3 | the profile, the CRM record, the objective, the run mode; the company's mod (UH0.1g) | [../uh/README.md](../uh/README.md) |
| UH0 discovery core | discovery, once per client: code, docs, calls, live systems, the stack map, data counts, people, the interview | [../uh/uh0-discovery.md](../uh/uh0-discovery.md) |
| SH3 mh1.0 | SH3's add-on to UH0 discovery: the org, the money and compliance pictures, today's meetings; with no SH1 scope yes covering it, its scope and size | [mh1.0-entry.md](mh1.0-entry.md) |
| UH0.7 | after the add-on, before the scope packet (UH0.3 order); zero boards when SH3 runs alone, and § The look then sets the MIC page, the weekly video and training material | [../uh/uh0.7-design.md](../uh/uh0.7-design.md) |
| SH3 mh1.0d | after the yes to data handling: sources, the addendum, the dry run, connectors, the routine host | [mh1.0d-addendum.md](mh1.0d-addendum.md) |
| SH3 mh1 to mh4 | the ring below | |

GCCO is numbered in letter order: mh2.1 Governance, mh2.2 Cadence, mh2.3 Compensation, mh2.4 OKRs.
The work starts with Cadence (mh2.2), because the meetings frame the governance; Governance comes in
second at the OMI bar, with the day-one org chart (mh1.1) as its baseline.

## Run modes

- **SH3 with no SH1 scope yes** (alone, with SH2, or added later): the add-on carries one packet of its own: scope,
  size, running costs and data handling (mh1.0b1 to b3). No SH1 dependency.
- **With SH1:** SH1 mh1.3 carries the same four for SH3. The add-on (mh1.0a) runs before that packet; mh1.0c on runs
  after its yes.
- **Added later:** a client already through UH0 discovery runs only the add-on, then the ring.
- **Where the run lives:** `<run>` is where the [glossary](../glossary.md)'s Run folder line puts it;
  `<run>/sh3/` moves into a client's repo only when [data handling](data-handling.md) dh2 allows. SH3's outputs land in `<run>/sh3/`; raw exports
  only in `<run>/sh3/sources/`, git-ignored ([data handling](data-handling.md)).
- **Open items:** one place, `run.md` § Open questions.
- **Agents:** writer `operator` on every step. Checkers `ledger` (numbers), `compliance`
  (people, filings), `critic` (words, plans); never the writer.

## Steps

| mh1 Baseline (once) | mh2 GCCO (letter order; installed per omi1, one letter at a time) | mh3 Monthly run | mh4 Scale and learn (quarterly) |
|---|---|---|---|
| [mh1.0 Entry](mh1.0-entry.md), [mh1.0d Addendum](mh1.0d-addendum.md) | [mh2.1 Governance](mh2.1-governance.md) | [mh3.1 Close](mh3.1-close.md) | [mh4.1 OMI re-score](mh4.1-omi-rescore.md) |
| [mh1.1 Org map](mh1.1-org-map.md) | [mh2.2 Cadence](mh2.2-cadence.md) | [mh3.2 People](mh3.2-people.md) | [mh4.2 Fail points](mh4.2-fail-points.md) |
| [mh1.2 Money map](mh1.2-money-map.md) | [mh2.3 Compensation](mh2.3-compensation.md) | [mh3.3 Compliance and tax](mh3.3-compliance-tax.md) | [mh4.3 Root cause](mh4.3-root-cause.md) |
| [mh1.3 Compliance map](mh1.3-compliance-map.md) | [mh2.4 OKRs](mh2.4-okrs.md) | [mh3.4 The client's pipeline](mh3.4-client-pipeline.md) | [mh4.4 Edits](mh4.4-edits.md) |
| [mh1.4 OMI baseline](mh1.4-omi-baseline.md) | | [The MIC page](mic-page.md) | |

Shared inside SH3: [OMI](omi.md) (the one copy of its rule), [data handling](data-handling.md),
[triggers](triggers.md), [sizes](sizes.md), [talent funnel](talent-funnel.md), [infinity loop](infinity-loop.md), [getting paid](getting-paid.md), [unit economics](unit-economics.md), [SOP library](sop-library.md), [buyer support](buyer-support.md), [delivery checklists](delivery-checklists.md), [vendors](vendors.md), [stack security](stack-security.md), [legal and risk](legal-risk.md).

## STOPs

| Step | Whose | The one thing they do |
|---|---|---|
| mh1.0b3 (no SH1 scope yes covers SH3) | the client owner | agrees SH3's scope, size, running costs and data handling |
| mh1.4 | the client owner | confirms the baseline is true |
| mh2.1f | the client owner | confirms the governance table (logged; not counted as a STOP) |
| mh2.3g | the client owner | sets the compensation |
| mh2.4g | the client owner | approves the year's target, channel goals and budget |
| mh3.1 to mh3.4 | per the gates below | says yes to a gated action |
| mh4.4 | the owner (their company), the builder (the play) | approves the edits |

Every STOP ships a [recap](../uh/stop-recap.md); a skip takes an [override](../uh/overrides.md)
line. A client STOP packet reaches the client only on your send.

## SH3's gates

The authority for SH3 ([../gates.md](../gates.md) links here): a person's yes in chat, every
time. Adding them to your standing rules is the firm owner's call, as a diff only.

| Gate | Whose yes |
|---|---|
| Payroll runs and any pay change | the client owner |
| Payments, bill runs, transfers, refunds | the client owner |
| Tax filings and tax payments | the client owner, or whoever files for them |
| Offers, exits, employment and contractor contracts | the client owner |
| Granting or removing access to any system | the client owner, or their admin |
| Anything sent: email, text, post, invite, outreach | the person it goes out as |
| Starting a scheduled routine | the builder (standing configuration) |
| Opening a new tool's account (support, security, a password manager) | the client owner |
| Publishing anything public (an FAQ, a help page) | the client owner |
| Filing with a state or registry, signing a contract, or sending or answering a demand | the client owner |

`operator` never holds money, types an account, routing or card number, or enters a credential.

## Old labels (before 2.35.0)

Taken out, never reused, and history wherever they're logged.

| Old label | Where it went |
|---|---|
| SH3 mh1.0b4 proposal and contract, SH3 mh1.0b5 signature | out; the one packet is mh1.0b3 |
| SH3 mh1.0c2 CRM phase | out; the phase bar is [UH0.1](../uh/uh0.1-crm.md)'s |
