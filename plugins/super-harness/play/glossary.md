# Glossary

## Labels
`mh1.1e` is mini harness 1, step 1, sub-step e. SH2 and SH3 labels always carry the prefix
(`SH2 mh2.1d`), because `mh1` alone means SH1. UH steps: `UH0.0` to `UH0.8`, all inside the UH0 Front door loop
(sub-steps `UH0.4a`, `UH0.7a`). `UH1` and `UH2` are loops, never steps. Running a mini harness by name (`mh1`,
`SH2 mh3`) runs every step and sub-step under it, in order. Labels are addresses for finding
and editing, never a menu to skip from. SH2's deal, the firm selling the engagement, is labeled
`SH2 d1` to `SH2 d4` (sub-steps `SH2 d1a`), never a mini harness; SH2 devices number their own
lines (`SH2 tr1`, `SH2 rf2`, `SH2 br3`).

## Label map

Pass 5 (2.22.0): SH2 runs Sell, Market, Train, Learn, and the firm's pitch, proposal, contract
and payment leave mh2 as the deal (d1 to d4). The old to new table is
[sh2/README.md § Old labels](sh2/README.md).

Pass 4: discovery and design fold into UH0; UH1 and UH2 become loops.

| Old (pass 2) | New | File |
|---|---|---|
| UH1 Discovery | UH0.4 to UH0.6 | [uh/uh0-discovery.md](uh/uh0-discovery.md) |
| UH1.1 Starting point | UH0.4 | [uh/uh0.4-starting-point.md](uh/uh0.4-starting-point.md) |
| UH1.2 Intake | UH0.5 | [uh/uh0.5-intake.md](uh/uh0.5-intake.md) |
| UH1.3 Interview | UH0.6 | [uh/uh0.6-interview.md](uh/uh0.6-interview.md) |
| UH2 Design | UH0.7 | [uh/uh0.7-design.md](uh/uh0.7-design.md) |

Sub-step letters carry over: `UH1.2q` is `UH0.5q`, `UH2j` is `UH0.7j`.

Pass 2 (from SH1):

| Old | New | File |
|---|---|---|
| SH1 mh1.1a Starting point | UH0.4 | [uh/uh0.4-starting-point.md](uh/uh0.4-starting-point.md) |
| SH1 mh1.1b Intake | UH0.5 | [uh/uh0.5-intake.md](uh/uh0.5-intake.md) |
| SH1 mh1.1c Interview | UH0.6 | [uh/uh0.6-interview.md](uh/uh0.6-interview.md) |
| SH1 mh1.1d Directions | UH0.7 Design | [uh/uh0.7-design.md](uh/uh0.7-design.md) |

Old numbered lines became letters in order: `mh1.1a3` is `UH0.4c`, `mh1.1b12` is `UH0.5l`.
SH1 mh1.1 keeps e, f, i and l; the gaps stay gaps (labels are addresses).

## The comms loop
`CM.1` Capture, `CM.2` Ingest, `CM.3` Parse, `CM.4` Push or pause, `CM.5` Start the build, each with sub-steps (`CM.4b`): [uh/comms-loop.md](uh/comms-loop.md). Push: filed on its own, low risk. Pause: held in a review queue for a person's yes. Work agreed on a call the operator was on is approved unless they said to hold it; a held item goes on a concept epic. Start the build: the client's mini watches the CRM and opens one session per call, which runs SH1 mh1 and mh2, STOPs once, and goes live on `4go`.

## The feedback loop
`FB1` to `FB10`: [uh/feedback-loop.md](uh/feedback-loop.md). Statuses the user sees: Submitted, Viewed, In progress, Answered, Done.

## The true-up
`TU0` to `TU9`: [uh/trueup.md](uh/trueup.md). Everything a client asked for, checked against the live app. Missed: an open ask nothing was tracking. Leak: the step, agent or route that should have caught it. Not the books' monthly true-up.

## Marks
- **[FIRM: ...]:** a value only the firm owner sets, with the default in force until they do.
- **[CLIENT: ...]:** a value only the client gives, asked at the next STOP.
- **[unknown]:** a number not found. Never a guess.

## Terms
- **UH, the ultra harness:** three loops, each made of micro loops. A run name,
  never a price: the price is a flat size tier (SH1 mh1.3b).
- **UH0 Front door:** UH0.0 to UH0.7, once per client: profile, CRM, objective, run mode,
  discovery, the picked look. UH0.8 Resume stands in for the parts already met when a signed
  client has no run file.
- **UH1 Win and build:** SH1 Build and SH2 Sales and marketing.
- **UH2 Scale:** SH3 Team and scale and SH4 Assurance; the next build starts back at UH0.
- **SH2 Sales and marketing:** the client's own sales and marketing, in the order Sell (mh1:
  buyer, offer, scripts, deck), Market (mh2: campaign, timeline, launch, follow up), Train (mh3:
  the LMS, lessons, certification, first live leads), Learn (mh4).
- **The deal (SH2 d1 to d4):** the firm sells the engagement to the buyer: pitch, proposal,
  contract, payment and hand-off. Runs after the SH2 mh2.2 STOP and before mh2.3 Launch.
- **LMS:** learning management system, where a client's sellers take lessons, the quiz and the
  certification (SH2 mh3.1).
- **SH4 Assurance:** four checks once something is live or being delivered: True-up, Security, Hygiene, Process adherence ([sh4/README.md](sh4/README.md)).
- **Quarter pass:** SH4's checks run again each quarter, in their own dated folder; a closed build stays closed.
- **Requests:** `<run>/requests.md`, one row per thing the client asks for, read every business day ([uh/feedback-loop.md](uh/feedback-loop.md) FB8).
- **UH0 discovery (UH0.4 to UH0.6):** the core every client gets once, plus each harness's add-on ([uh/uh0-discovery.md](uh/uh0-discovery.md)).
- **Add-on:** a harness's own discovery files, run inside UH0 discovery only when that harness is in the mode.
- **UH0.7 Design:** the boards and the client's pick of the look ([uh/uh0.7-design.md](uh/uh0.7-design.md)).
- **SH, a super harness:** four mini harnesses in a ring, mh1 to mh4. SH1 Build, SH2 Sales and
  marketing, SH3 Team and scale, SH4 Assurance.
- **mh, a mini harness:** four steps, mhN.1 to mhN.4. SH1 mh1's add-on files (mh1.1e, mh1.1f,
  mh1.1i, mh1.1l) are sub-steps of mh1.1, and mh1.2c of mh1.2, never extra steps.
- **Price and terms:** the client's price for their own product: the model (how they charge), three rungs (Entry, Standard, Premium) each with the trade it makes, add-ons, a capped Priority, the terms, and the contract their buyers sign ([price/README.md](price/README.md)). Never the firm's price.
- **STOP:** Show The Owner Progress. A step that's genuinely a person's ([gates.md](gates.md)).
- **Gate:** an action no agent takes alone ([gates.md](gates.md)).
- **Override:** a logged line that lets a STOP be skipped ([uh/overrides.md](uh/overrides.md)).
- **Run folder:** `docs/clients/<slug>/` before signing; after signing, `run/` in the client's repo when the client has one, in any mode; with no client repo it stays in `docs/clients/<slug>/`. One exception: `<run>/sh3/` moves only when [SH3 data handling](sh3/data-handling.md) dh2 allows, else it stays in `docs/clients/<slug>/sh3/`. `run.md` and
  `objective.md` at its top.
- **Open questions:** one place only, `run.md` § Open questions, each with a topic and a default, or why it has none (rule 14). An answer moves the row to § Decisions ([questions.md](questions.md)).
- **Set aside:** a question the work in hand can be finished without. It waits under its topic and comes back when that topic is the work, or at the weekly review.
- **Late:** a question the epic needed that turned up after its batch went out. It's counted, to show how well the questions were worked first.
- **Side chat:** a separate chat session for a concept that needs more than a short answer and isn't the work in hand. It changes nothing, and ends in one line: a decision, a weekly row, or dropped ([questions.md](questions.md) § Side chat).
- **Objective:** the short term and long term lines every step serves ([uh/uh0.2-objective.md](uh/uh0.2-objective.md)).
- **Phase bar:** Prospect, Proposal sent, Contract sent, Contract signed, Payment received.
- **Three docs:** the canvas, the prototype, live vs design.
- **Verb sweep, replacement inventory, funnel sheet, OMI:** named checks; each has its file.
- **Lanes:** Pilot push and Full ring ([lanes.md](lanes.md)).
- **Mod:** a company's overlay on the play (a file in the run folder).
- **Company A:** the sample in examples. Swap in the real company.

## Shorthand
- `mhNgo`: run that mini to its end with no check-ins; STOPs and gates still hold.
- `SHgo`: run a whole super harness to its end the same way.
- `uhgo`: run `uh-scan.mjs` on this machine and fix each FAIL row it can (install or update the plugin, move a stale copy to `~/.claude/spares/`, pull); name the rest as blocks, and never change the git identity to clear a row. On a machine with no plugin yet, first: `claude plugin marketplace add andomccall/super-harness`, then `claude plugin install super-harness@super-harness`, in a new session after. Then run the step it names (UH0.8 Resume for a signed client with no run file, UH0.0 for a new one, else the run's current step; on "ask", every question that step owes in one numbered list, rule 48) and go on through every owed and due step like `SHgo`. STOPs and gates still hold.
- Ship stage: where a change stands, 0 to 4, reported as N/4. 0 Discovery, scope, design (before code; ends in a proposal); 1 Branch (local, committed or not); 2 Push (on GitHub, a side branch); 3 Merge (the PR lands in main; Vercel builds Production); 4 Deploy (the Production build live on the project's own domain, read from its Vercel config).
- `LO` (leave open), as an answer to a rule 48 question: not answered now and not dropped. It stays in `run.md` § Open questions marked LO, and the epic can't close until it's answered or `DQ`'d.
- `DQ` (delete question): drop the question, logged with the date; the agent builds without it.
- `weekly`: answer this at the weekly review, not now. No answer to a quick idea means the same.
- `weekly review`: show every weekly and set aside row in this repo as one list, by topic. Each gets an answer, another week, or `DQ` ([questions.md](questions.md) § Weekly).
- `Ngo` (`4go`, `go4`): take the work to ship stage N with no check-in per stage; `4go` includes the PR, the merge and the confirmed Production build. STOPs and gates still hold. `/4go` is the command (the `4go` skill): in a session that's on a run it carries that run on; otherwise, a small change from idea to live without running SH1; at a STOP, that STOP approved, so after SH1 mh2.4 it runs SH1 mh3; after a batch of questions, yes to each as asked, never to a quick idea, a set aside question or a weekly row; `/4go all`, everything in flight in this session. The other numbers are words, not commands.
