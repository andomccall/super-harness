# The business map

The one map of a business the ultra harness runs on: every system a company needs, which step
builds it, how it's scored, and the loop that makes the play and its agents better each cycle.
Draft, 2026-12-05.

## The nodes

Each node is one system. Its score is 0 to 3: **0** missing, **1** exists but not written down,
**2** written and used, **3** measured on a number that's read each month. The score is taken at
UH0.4 (baseline) and again at each harness's mh4 for the nodes that harness touched.

| # | Node | The question it answers | Built by | Artifact | Status in the play |
|---|---|---|---|---|---|
| 1 | Identity | who they are, how they look and sound | UH0.0, UH0.7 | `profile.md`, the picked look | covered |
| 2 | Objective | what has to be true in 90 days and 12 months | UH0.2 | `objective.md` | covered |
| 3 | Market | who else sells this, at what price | UH0.0h, P1 | `profile.md`, `pricing.md` § Market | covered |
| 4 | Offer | what's sold, to whom, by when | SH2 mh1.2 | `offer.md` | covered |
| 5 | Price model and terms | how they charge, three ways to buy, what the buyer commits to | [price/](price/README.md) P2 to P4 | `pricing.md` | new 2026-12-05 |
| 6 | Customer contract | what the buyer signs | P5 | `customer-terms.md` | new 2026-12-05 |
| 7 | Demand | how buyers find them | SH2 mh2.1 | campaign, funnel sheet, capture table | covered |
| 8 | Sales | how a lead becomes a signed buyer | SH2 mh1 Sell (scripts, deck, objections), SH2 mh3 Train (the LMS, certification, first live leads) | `playbook.md`, `sales-deck.md`, `objections.md`, `certifications.md` | covered (2.22.0) |
| 9 | Getting paid | invoicing, collections, refunds, failed payments | SH3 mh1.2f, mh3.1f ([getting paid](sh3/getting-paid.md)) | `getting-paid.md` | covered (2026-12-06) |
| 10 | Customer record | one place every customer lives, and every conversation with them | rule 33, UH0.1, SH2 mh2.2, SH1 mh1.1m (a starter CRM when there's none), the comms loop (rule 41) | the CRM, `comms.md` | covered |
| 11 | Delivery | the product or service the buyer gets | SH1 (software), SH2 mh2.3 (campaign), SH3 mh2.1i ([delivery checklists](sh3/delivery-checklists.md), a service's own delivery) | the build, the delivery log, `delivery-checklists.md` | covered (2026-12-06) |
| 12 | Support | how a buyer gets help | SH3 mh1.1g, mh3.4e ([buyer support](sh3/buyer-support.md), the client's own buyers); the feedback loop FB8 and FB9 ([requests](uh/feedback-loop.md), the firm supporting the client) | `buyer-support.md`, `requests.md` | covered (2026-12-06) |
| 13 | Retention and growth | renewals, reviews, referrals, upsells | SH2 mh2.4g, mh2.4h, mh2.4i ([buyer renewals](sh2/buyer-renewals.md), the client's own buyers) | ask ledger, `buyer-renewals.md` | covered (2026-12-06) |
| 14 | Team | who does the work, pay, hiring, onboarding | SH3 mh2.3, mh3.2 | org map, comp | covered |
| 15 | Cadence and governance | how decisions and meetings run | SH3 mh2.1, mh2.2 (GCCO in letter order; Cadence installs first) | MIC page | covered |
| 16 | Money | books, close, cash, margins | SH3 mh1.2, mh3.1 | money map, close packet | covered |
| 17 | Compliance | filings, outbound, data, consumer rules | SH3 mh1.3 (filings, the calendar), SH3 mh1.3g (each state's rows added and passed before work goes out), `compliance` on SH2 ([sh2/outbound-compliance.md](sh2/outbound-compliance.md), rows by state), P4 and P5 ([price/terms-compliance.md](price/terms-compliance.md), T8 privacy), SH1 mh1.1e10 (the product's fine print) | compliance map, the two rule lists | covered (2026-12-06): every category has its rule and columns; the state rows grow per client from primary sources |
| 18 | Stack | the tools and who pays for each | UH0.5 | stack map | covered |
| 19 | Data and security | backups, access, offboarding | UH0.4b (read only), SH1 mh4.2 (built software), SH3 mh1.3f, mh4.1g ([stack security](sh3/stack-security.md), the whole stack) | security sweep, `incident-plan.md`, `stack-security.md` | covered (2026-12-06) |
| 20 | Unit economics | cost to win a customer, lifetime value, payback | SH3 mh1.2f, mh4.1e ([unit economics](sh3/unit-economics.md)), the SH2 funnel sheet's CAC | `unit-economics.md` | covered (2026-12-06) |
| 21 | Product loop | how buyer feedback becomes the next build | the feedback loop (rule 43: an in-app button to the builder's CRM, status back), SH1 mh4, rule 39, FB8 ([requests](uh/feedback-loop.md)), TU9 ([the true-up](uh/trueup.md)) | `feedback.md`, as-built canvas, `requests.md` | covered |
| 22 | Know-how | the process docs someone other than the owner runs from | SH3 mh2.1h ([SOP library](sh3/sop-library.md)), taught at SH3 mh3.2d | `sop-library.md` | covered (2026-12-06) |
| 23 | Legal and risk | the entity, licenses, insurance, trademarks | SH3 mh1.3b (licenses, insurance), SH3 mh1.3h, mh4.1h ([legal and risk](sh3/legal-risk.md): entity, ownership, contracts, IP, open matters, the risk register) | compliance map, `legal-risk.md` | covered (2026-12-06) |
| 24 | Vendors | suppliers and cost of goods, for anyone who resells or ships | SH3 mh1.2g, mh3.1g ([vendors](sh3/vendors.md)) | `vendors.md` | covered (2026-12-06), when the business has them |
| 25 | Business setup | the entity, owners and equity, bank, books, payments, domain and email | UH0.4h ([business setup](uh/business-setup.md)) | `business-setup.md` | covered (2026-12-06) |

## The cycle: how it gets better each run

1. **Baseline.** UH0.4 scores every node 0 to 3 in `starting-point.md` § Business map, with the
   one piece of evidence for each score. `critic` checks each score against its evidence line.
2. **Pick.** UH0.6 names which nodes this run moves and to what score, tied to an `objective.md`
   line; the client confirms the picked nodes at the UH0.7 STOP (the look), the first client STOP
   after UH0.6. A node not picked isn't touched.
3. **Build.** Each picked node runs its steps: named writer, named skills, named checker, one Step
   log row (rule 38).
4. **Re-score.** Each harness's mh4 re-scores the nodes it touched, with evidence; `critic` checks it.
5. **Learn.** Every fail for work or a handoff, and every pass that changed a template, leaves a lesson; a fail for logging only needs none (rule 38f). The
   checker searches [lessons.md](lessons.md) first: a recurring miss reuses its id, a new one gets
   the next id. The id goes in the Step log row's Lesson cell. mh4.4 turns lessons into diffs on the step file **and** the
   writer agent's file, in the same commit.
6. **Play pass.** Each quarter, [uh/play-mh4.md](uh/play-mh4.md) reads every run's node scores and
   Step logs and patches the weakest node first.

## How we know the agents are getting better

| Measure | Read from | Target |
|---|---|---|
| First pass rate: steps every checker passed on round one, over steps checked | `play/scripts/agent-scores.mjs`, from every run's Step log | rises from one quarterly report to the next |
| Repeat misses: the same lesson id twice | `agent-scores.mjs`, from the Step logs' Lesson cells | zero; a repeat means the last edit didn't land |
| Collaboration: steps two agents wrote together that passed on round one, and the share of fails that are handoffs | `agent-scores.mjs` | the rate rises, the share falls |
| Checker misses: passed, then broke or missing live | `agent-scores.mjs`, from `sh1-post.md` § What broke and the true-up's recheck | zero |
| Node lift: score after minus score before, per run | `starting-point.md`, the mh4 re-scores | every picked node up at least 1 |
| Time per node: agent minutes per node | `play/scripts/check-run.mjs --json` rows, minutes summed per node through the Built by column | falls, read per 5 runs |

## Open

- Next: score all nodes by hand on one existing run folder (`runs/state-mint/training-videos`) with
  `critic` checking, to test the 0 to 3 scale before UH0.4, UH0.6 and each mh4 are edited.

- Nodes 9, 11 (service delivery) and 12 have no step. Each needs its owner harness and a step file
  before a run can pick it.
- UH0.4, UH0.6 and each mh4 don't yet carry the map lines in steps 1, 2 and 4 above; they're
  added once the map is agreed.
- Nodes 20, 22 and 24 have no step either.
