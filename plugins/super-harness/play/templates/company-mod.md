# The company mod: the 14 audit items

The company mod, `docs/sh/<slug>.md`, is what every session reads about one company on top of the play
(rule 1). [UH0.1g](../uh/uh0.1-crm.md) makes it; any step that learns something new about the company updates it
and adds a dated line to its change log. Each item is filled, or reads `unknown` with the step that will fill it.
A mod is never left with an item missing.

| # | Item | What it holds | Read by |
|---|---|---|---|
| 1 | Stack map | every system the company runs on: repo, hosting, database, domains, mail, the CRM, and whose account each sits in | UH0.4, SH1 mh3, the true-up |
| 2 | Who owns what | who owns the repo, the Vercel team and the Supabase org (UH0.1h), and every other account in item 1 | deploys, handover |
| 3 | System of record and surfaces | where each kind of data lives today, and every person who uses it: reps, operations, customers, vendors | discovery, SH1 mh1.1 |
| 4 | People and channels | who says yes to what, and where each person is reached | every STOP, the comms loop |
| 5 | STOPs and money | who approves spending, the spend caps, the billing pages | rule 6, gates |
| 6 | Gates | what is gated for this company on top of [gates.md](../gates.md) | every gated step |
| 7 | Lane rules | which lane each kind of change takes here ([lanes.md](../lanes.md)) | the lead |
| 8 | Writers and checkers | the company's own agents and the role each takes (rule 51), and any checker it adds | the lead, the lock |
| 9 | Verification route | how a session sees the app working: the URL, where the test sign-ins live (never their values), what only the owner can check | rule 7, SH1 mh3.4 |
| 10 | Brand | logo file, palette with hex, type, voice, and the source of each | design, SH2 |
| 11 | Data handling | where data is stored, each connector and its proven scope, what is private and stays on the owner's computer ([mh2.1](../sh1/mh2.1-wireframes.md) mh2.1a8) | SH3 data handling, design |
| 12 | Routine host and triggers | the machine and account that runs the company's routines, and one row per trigger: host, account, approver, start date | [SH3 triggers](../sh3/triggers.md) |
| 13 | Liveness signals | the uptime alerts and signals that say the app is up and in use, and who watches them | [feedback loop](../uh/feedback-loop.md) FB8 |
| 14 | Known quirks | anything a session would otherwise learn the hard way: a flaky integration, a naming clash, a slow build | every session |

Then a `## Change log` section: one dated line per change, the line removed, the line added, the step it lands in.
