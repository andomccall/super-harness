# The agent rules

Numbered as before, so old references still land. Where a step enforces a rule, the rule links
it; the detail lives there, once.

1. Read the index ([README.md](README.md)), the run's `run.md` and `objective.md`, and the company mod at the start of every session.
2. Run every step that isn't a STOP. At a STOP, write the one thing the person does and keep working on anything unblocked.
3. Report as the step with its prefix, plus the ship stage once SH1 reaches mh3: "SH1 mh3.2, Push (2/4)". Never "done" without the step.
4. Never skip SH1 mh2. A build shipped before design still owes its three docs.
5. Key names only in docs, never values.
6. Every paid service gets a named spend cap the day it's wired.
7. Verify in the running app, not from a passing build.
8. Long jobs skip bad records into a log, stop after 3 identical failures, and keep a running total.
9. At mh4.4, propose rule changes as a diff. The builder approves.
10. When a step finishes, move the run's step in `run.md` in the same pass.
11. Every client gets a Build Hub at SH1 mh1.4 ([sh1/build-hub.md](sh1/build-hub.md)).
12. Run locally with bypass permissions. Bypass never overrides a STOP or a gate ([gates.md](gates.md)).
13. When a new model ships, run the new model pass before the next run ([uh/play-mh4.md](uh/play-mh4.md)).
14. Keep every open question in one place, `run.md` § Open questions, each with a default. Scope questions get asked in UH0 discovery, never carried past the contract. A look is chosen at the UH0.7 pick ([uh/uh0.7-design.md](uh/uh0.7-design.md)) and refined at the walkthrough (SH1 mh2.3). Technical calls are the agent's, logged. Anything found mid-step gets a default and goes to the next STOP in one batch.
15. A thing missing a verb is a scope bug ([sh1/mh1.2c-verb-sweep.md](sh1/mh1.2c-verb-sweep.md)); mh3.4 checks again in the live app.
16. A build with users isn't scoped until its people, onboarding, payment, access and fine print are ([sh1/mh1.1e-people-access.md](sh1/mh1.1e-people-access.md)).
17. A replacement isn't scoped until its replacement inventory is ([sh1/mh1.1f-replacement-migration.md](sh1/mh1.1f-replacement-migration.md)).
18. Every screen says each thing once and passes the readability floor ([design-rules.md](design-rules.md)).
19. Every STOP ships a 60 second audio recap ([uh/stop-recap.md](uh/stop-recap.md)).
20. Name the build type and run build or buy before scope locks ([sh1/mh1.1i-type-buy-market.md](sh1/mh1.1i-type-buy-market.md)).
21. A go to market build isn't scoped until the company and funding scan is in `plan.md` (same file).
22. Every epic has a writer and a checker. The checker signs off before merge.
23. No campaign without an offer and a funnel sheet that reaches its objective on paper ([sh2/funnel-sheet.md](sh2/funnel-sheet.md)).
24. Every capture point has an owner and a response time before it goes live ([sh2/capture-table.md](sh2/capture-table.md)).
25. No SH2 mh3 close without the testimonial, review and referral asks made ([sh2/ask-ledger.md](sh2/ask-ledger.md)).
26. GCCO goes in one letter at a time, Cadence first ([sh3/omi.md](sh3/omi.md)).
27. Every merge passes the speed test on the Preview; every build gets a speed sweep at mh4.1 with before and after numbers.
28. A build that reaches SH1 mh3.4 closes mh4.4 within two weeks; until then the client's next build doesn't start ([sh1/mh4.4-upskill.md](sh1/mh4.4-upskill.md)).
29. The play runs its own mh4 every quarter and on every new super harness ([uh/play-mh4.md](uh/play-mh4.md)).
30. Every step and sub-step has a label. Running a mini harness runs every step and sub-step under it, in order. Labels are addresses, never a menu to skip from ([glossary.md](glossary.md)). The one exception: a step [UH0.8 Resume](uh/uh0.8-resume.md) marks met or past, by its § What counts table and the evidence pasted in `resume.md`, isn't rerun.
31. No AI caller, autodialed or prerecorded call, or marketing text goes out without consent on the lead, a Do Not Call check and the `compliance` checker's pass ([sh2/outbound-compliance.md](sh2/outbound-compliance.md)).
32. Nobody takes live leads before passing their certification ([sh3/talent-funnel.md](sh3/talent-funnel.md)).
33. Your own house first: no customer-facing work at scale before the business has its own place to manage customers ([uh/uh0.1-crm.md](uh/uh0.1-crm.md) for the firm's; SH2 mh1.4 checks the client's).
34. Every step file has an objective line, an agent, skills, an output and an exit ([step-template.md](step-template.md)). A step without them doesn't run.
35. A STOP is skipped only with a logged override line ([uh/overrides.md](uh/overrides.md)).
36. When a rule changes, grep every agent and skill file for the opposite instruction in the same pass. Where a skill and a step differ, the step wins and the skill is fixed. Grep every step's Runs in and Entry lines for the old path too.
37. Discovery (UH0 discovery) and design (UH0.7) run once per client, before any super harness; a harness added later runs only its add-on ([uh/uh0-discovery.md](uh/uh0-discovery.md)). A client resumed at [UH0.8](uh/uh0.8-resume.md) owes only the parts UH0.8 doesn't mark met or past.
38. Run a step as its file says, and prove it. Five parts hold on every run, no exceptions: (a) every STOP waits for the yes before the next step starts (an override only per rule 35); (b) each step gets its named checker right after it, before the next step, and the checker is never the writer; (c) every skill on the step's Skills line is called with the Skill tool; (d) one row per step in `run.md` § Step log; (e) every row from 2026-12-07 carries its Start and End clock time, so every run shows how long each step took, how long it waited on a person, and how long the whole run took (`play/scripts/check-run.mjs` totals them). The writer is the step's named agent, with one exception: on a Pilot push, or the firm's own internal run with no client and no build price, the main session may write a step if (b) and (c) still hold, and its row says `main session (rule 38 flex)`. Client runs always use the named writer. The other exception is a step whose own Agent line names a session as writer (UH0.1, which needs the signed-in browser on the firm's CRM; the play's own mh4; Setup Code; the STOP recap); `play/scripts/play-registry.mjs` keeps that list and fails any other step with no writer agent. An agent named in a step is the project's own `.claude/agents/<name>.md` first, then `~/.claude/agents/`, then the plugin's `super-harness:<name>`; with none of the three, the step stops and says so, never an improvised writer. A step with no row isn't done, and the checker rejects a step whose row shows a wrong writer, a missing skill, no checker verdict or no Start time. Reading a run of step files in one pass is reading, not running ([step-template.md](step-template.md) § The run folder).
39. Design leads every change to a built app, and the design follows the app once it's live. A new build, a Full ring item or a Pilot push on something already live starts as a new version of its canvas, drawn on the as-built version, never a fresh canvas and never code first ([sh1/mh2.1-wireframes.md](sh1/mh2.1-wireframes.md) mh2.1a0, [lanes.md](lanes.md)). After it's live, the canvas is brought to as-built and checked side by side against the live screens ([sh1/mh3.4c-as-built.md](sh1/mh3.4c-as-built.md)). An agent never asks whether to update the design: it does, first.
40. Visual work gets a visual check, because `critic` reads words and plans, not screens. Every step the `design` agent writes gets, after `critic`, a visual check run by a session that isn't the writer: `design:accessibility-review` (contrast measured on rendered colors, type size), `design:design-critique` (against the picked look and [design-rules.md](design-rules.md)) and, where the repo has it, a row check at desktop and phone widths. Its verdict goes in the Step log's Checker cell beside the critic's. Under the rule 38 flex the visual check is a spawned session, and it measures again on its own, never copying the writer's numbers (mh2.3a4).
41. Every conversation runs through the comms loop: captured, ingested once, parsed, then pushed or paused for a person's yes ([uh/comms-loop.md](uh/comms-loop.md)); a client with no CRM gets one at [sh1/mh1.1m-starter-crm.md](sh1/mh1.1m-starter-crm.md).
42. Sign-in respects the user: every app a build ships offers Sign in with Google and an email and password account with a working reset (and Sign in with Apple on an iOS app that offers Google). A one-time email link or code is a fallback, never the only way in ([sh1/mh1.1e-people-access.md](sh1/mh1.1e-people-access.md)).
43. Every app a build ships has a feedback button on every signed-in screen: a note and a screenshot land in the builder's CRM on the client's record, and the user sees it was submitted, viewed and answered, with the builder's reply ([uh/feedback-loop.md](uh/feedback-loop.md)).
44. Several features handed over together ship as one batch: one feature branch, one commit per feature, one PR into main at the end, so Vercel builds one Preview, not one per feature. Only a fix that can't wait for the batch gets a PR of its own ([sh1/mh3.1-branch.md](sh1/mh3.1-branch.md) mh3.1a3).
45. Every database change is a migration file in the repo's `supabase/migrations`, written on the branch and shipped in the same PR as the code that needs it. Never a change clicked in the Supabase dashboard, and never loose SQL run against a live database. Applying it live stays a gate ([gates.md](gates.md)), and it goes in with `supabase db push`, so the live migration history carries the file's own version ([sh1/mh3.1-branch.md](sh1/mh3.1-branch.md) mh3.1a6).
