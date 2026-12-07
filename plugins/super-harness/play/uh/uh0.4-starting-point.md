# UH0.4 The starting point

Serves: both lines in `objective.md`. Names where the client stands today from evidence, so the
short term line starts from real assets and the long term line isn't built on a stage someone skipped.
Runs in: every run, every mode, once per client, first UH0 discovery step. Entry: UH0.3 done, `run.md`
and `objective.md` exist.
Agent: writer `scout` · checker `critic`
Skills: `discovery`
STOP: none

## Input
- `run.md`, `objective.md`, the company mod (`docs/sh/<slug>.md`)
- the client's folder (find it on disk, never from an index), its git remote, its live URL

## Do
- UH0.4a Name the stage, 0 to 5, of the systems the mode touches (the build for SH1; the site and lead system for SH2; the books, payroll and HR stack for SH3), with the one piece of evidence that proves it.
- UH0.4b Fill the asset inventory, one line each, each with its source (a command, a URL, a file) or "not found":
  - code: none, cloud only, local with no git, in git
  - hosting: none, Vercel, other; Preview and Production each answering or not
  - database: none, Supabase, other; row level security on or off; a backup or none
  - domain and email: owned, DNS set, sending set up
  - sign-in: none, a demo login, real accounts and roles
  - payments: none, test, live
  - users: none, testers, paying, and how many
  - website and CRM: what exists, where leads go today
  - accounts: who owns each login, the client or a person who might leave
  - the client's own CRM: where their prospects, proposals, contracts and orders live; spreadsheets and inboxes count as none ([rule 33](../rules.md))
  - the business: entity and EIN on file (yes or no, never the number), cap table, business bank account, books, Stripe, domain and email, each done or missing ([business setup](business-setup.md))
  Production reads go through the database MCP or a read-only role, never the service key; row level security is read from the live database, not from migrations.
- UH0.4c When SH1 is in the mode and the stage is 2 or above, mark each production checklist item pass or fail: in git, Preview and Production on Vercel, a database with row level security and a backup, a domain, real sign-in (Google plus email and password, never a one-time link alone, [rule 42](../rules.md)), keys out of the code, the speed budget ([design rules](../design-rules.md)), one first user signing in for real.
- UH0.4d Record the other starting variables: who does the work (the owner with their agent, a builder, their team), the deadline that matters (launch, funding, contract end, swap day), budget and runway.
- UH0.4e Mark regulated data yes or no (health, payments, HR, kids). Yes adds `compliance` as a checker at SH1 mh1.1e and mh4.2, and on SH3's people and filings steps.
- UH0.4f Mark whether each person who runs the agent (the firm's team, or a client who will run their own) is on Claude Code, with the [Setup Code](setup-code.md) date. Setup Code is for them only, never a requirement for a client in SH2 or SH3 alone. It runs before UH0; a no here is a miss: run it before UH0.5 and log the miss in `run.md`. A miss holds UH0.5: `run.md` shows it as the gate, with the person's command.
- UH0.4g Write the next step into `run.md`: UH0.4h when a setup piece is missing, otherwise UH0.5.
- UH0.4h When any business setup piece is missing (the entity, the cap table, the bank account, the books, Stripe, the domain and email, account ownership), run [business setup](business-setup.md) SU1 to SU9; always at stage 0 and 1.

## The stages

| Stage | What it is | Owed first, beside discovery |
|---|---|---|
| 0 Idea | nothing built | build or buy (SH1 mh1.1i), the one page plan |
| 1 Cloud prototype | an artifact or cloud demo, nothing local | pull it local, put it in git |
| 2 Vibed app, half set up | it works; no git, Vercel, Supabase, domain or real sign-in | the production checklist |
| 3 Live, first users | real people sign in | the speed and security sweeps on what's live, onboarding, payment, a feedback loop |
| 4 Revenue, growing | paying users | a fix and feature lane, the scoreboard row, the funnel sheet (SH2) |
| 5 Scaling business | a team and revenue | the replacement inventory when SH1 runs; GCCO when SH3 runs |

Entry rule: every client enters at UH0.4 and passes [UH0.7](uh0.7-design.md). No new screen is built
before SH1 mh2.1, whatever exists: a prototype or a live app is evidence for mh2, never a
substitute for the canvas. A stage 3 to 5 build owes its three docs for what's already live.

## Output
- `business-setup.md` (UH0.4h, when a piece is missing)
- `starting-point.md` in the run folder: stage, inventory, checklist (when SH1), variables,
  regulated yes or no, Setup Code dates

## Exit
- when a setup piece is missing, `business-setup.md` exists and passes its own Exit lines (UH0.4h)
- the stage names its evidence line
- every inventory line has a source or "not found"; none is from memory
- SH1 in the mode at stage 2 and above: every checklist item marked pass or fail
- regulated data marked yes or no, and every person who runs the agent has Setup Code dated or logged as a miss
- `run.md` shows UH0.5 as the next step
