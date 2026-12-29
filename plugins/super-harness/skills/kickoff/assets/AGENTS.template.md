# {{PROJECT}}

{{OUTCOME}}

Firm: {{FIRM}} · Work is for: {{OWN BUSINESS OR CLIENT NAME}} · Whose yes counts: {{NAME}} · Started: {{DATE}}
This project runs the Super Harness play. Step files: `<plugin>/play/`
(index `play/README.md`). Read the step file before starting a step; its Exit is done.

## Agents (from the super-harness plugin)
| Agent | Writes or checks |
|---|---|
| scout | UH0.0, UH0 discovery and SH1 mh1: intake, interviews, scope, running costs |
| design | UH0.7 boards, SH1 mh2 wireframes and prototype |
| marketer | SH2: buyer, offer, scripts, sales deck, campaign, funnel, follow up, LMS and certification (files only) |
| operator | SH3: org, money and compliance maps, GCCO, close packet |
| critic | checks any doc, plan or scope before a STOP |
| ledger | checks every number against its source |
| compliance | checks people, filings, outbound and regulated data |
| observer | reads how the build went, for mh4 |
| goals | orders the epics at SH1 mh1.2 |
| build | SH1 mh3 and mh4 code, on a branch, PR only |
| db | schema, migrations, access policies and seeds |
| review | checks every PR before merge |
The checker is never the writer.

## Skills
crm-setup (UH0.1), objective (UH0.2), discovery (UH0 discovery), directions (UH0.7), verb-sweep (SH1 mh1.2c),
deck, recap (every STOP), build-hub (SH1 mh1.4), speed-test (SH1 mh3.3, mh4.1), funnel-sheet
(SH2), omi-score (SH3), observe (every mh4), critic, kickoff, sh1 to sh4, 4go and team (the commands below). Visual checks (rule 40) use the
design plugin's accessibility-review and design-critique; check a run with
`node <plugin>/play/scripts/check-run.mjs docs/clients/<slug>/run.md`.

## Commands (the same for everyone on the team)
| Type | Does | Stops at |
|---|---|---|
| `/uh` | scans the machine and repo, runs the next due step | every STOP and gate |
| `/sh1` (or `/sh2`, `/sh3`) | runs that super harness from the next step to its mh4 end | every STOP and gate |
| `/sh4` | runs every Assurance check that's due today | every STOP and gate |
| `/sh1 mh2` | runs SH1 through the end of mh2 (the design freeze), then stops | the end of mh2 |
| `/sh1 mh1-mh2`, `/sh1 mh1.3` | a range from mh1, or through one step | the named end |
| `/4go` (or `/4go all`) | takes the work in hand live: a small change from idea to production, through the small design pass, or, after the SH1 mh2 STOP, the approved designs through mh3 | every gate, the next STOP, or a change too big for it |
| `/team` | team setup: the owner first, a new person, someone leaving | every gate |
| `/trueup` | everything the client asked for against the live app: done, outstanding, missed, and the fix | the outstanding table, before anything is built |
| `/harness-status` | the harness lock's mode (locked or open), which agents have run in this session, how many writes it refused, and the project's swapped agents and extra writers (`.claude/super-harness.json`, rule 51) | right away |
| `/harness-off` | lifts the harness lock for this session, so the main session may write the work itself; the person types it, never an agent | right away |
Full card: `<plugin>/play/uh/team-setup.md`.

## Step order
1. UH0.0 Profile, UH0.1 CRM, UH0.2 Objective, UH0.3 Run mode
2. UH0 discovery: UH0.4 Starting point, UH0.5 Intake, UH0.6 Interview
3. UH0.7 Design: the boards and the client's pick
4. SH1 mh1 Prelim: mh1.1 add-on, mh1.2 Concept, mh1.2c Verb sweep, mh1.3 Scope and running costs
5. SH1 mh2 Design: mh2.1 Wireframes, mh2.2 Prototype, mh2.3 Walkthrough, mh2.4 Freeze
6. SH1 mh1.4 Build Hub and decks, beside mh3
7. SH1 mh3 Dev: mh3.1 Branch, mh3.2 Push, mh3.3 Merge, mh3.4 Deploy, mh3.4c As built
8. SH1 mh4 Post: mh4.1 Code and speed sweep, mh4.2 Security, mh4.3 Post mortem, mh4.4 Upskill
SH2 and SH3 run in the order UH0.3 declares. Report every update as the step: "UH0.5, next UH0.6".

## STOPs (a person's yes in chat, never inferred)
| Step | Whose yes |
|---|---|
| UH0.2 objective agreed | the client |
| UH0.7 look picked | the client |
| SH1 mh1.3 scope, cut list, running costs | the client |
| SH1 mh2.4 design frozen, no code before it | the client |
| SH1 mh4.4 new rules | the builder |
SH2 and SH3 STOPs: their READMEs. Every STOP ships a packet and a 60 second recap (recap skill).
A STOP is skipped only by an override line (`play/uh/overrides.md`).

## Gates (no agent does these alone)
Spending money, production database migrations, moving money or any trade, publishing to an
app store or third party platform, sending to a customer or contact list, rotating keys or
flipping a live integration, rewriting published history. Hand over the exact command and wait.

## Run folder
Your own business: `run/` in its private repo. An outside client: `docs/clients/{{SLUG}}/` until the go, their repo after.
- `run.md`: mode, current step per harness, § Open questions, § Decisions (`<plugin>/play/questions.md`)
- `objective.md`: the short and long term lines
- `crm.md`: the CRM record ({{CRM}})
- every output a step names lands here

## Design
The client's brand when it has one; with none, black on white. Light theme. Body text 16px
or more, contrast 4.5 to 1. Rules: `play/design-rules.md`.
