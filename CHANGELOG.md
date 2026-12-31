# Changelog

## 2.40.1

- No more audio recap at a STOP (rule 19, Ando 2026-12-31: it wasn't effective). Every STOP still ships its written packet, `stop-<step>.md`; the `recap` skill now writes only that. No `say`, no `.m4a`, no script.

## 2.40.0

Found by Saskia (Sas) of Paira design studio, who ran the play end to end on her studio's CRM (2026-12-28 and 29) and wrote up every place it broke or lost her. Every fix below except rule 39 comes from her report.

- A starter Build Hub from UH0.1 (rule 11, `build-hub.md` hub0): the agreed aim, where the run is, what's next and who it waits on, from the first step instead of after design approval. It grows into the four tabs at SH1 mh1.4. Once the aim is agreed it carries a first rough look, so there's something to see in the first half hour.
- Every STOP packet opens with `objective.md`'s two lines word for word, names any narrowing as drift with the owner's dated words or as a question, and checks the Hub matches `run.md` (`stop-recap.md` recap0, recap0a).
- `/audit`: the plugin's version of the Book's Audit button. Read only, every build against the play, the top 5 gaps by how soon they bite.
- Kickoff fills `.claude/super-harness.json` with your own agents and hands it over as one `!` line to paste. Only you still write that file.
- The walkthrough includes real work: the owner does one task from this week on the prototype before the freeze (SH1 mh2.3b2a).
- Three rules that couldn't all be met: an owner's kept look is a logged decision with both ratios (mh2.3a7 and its Exit), masking holds for published and shared prototypes (mh2.2b2 and its Exit), and the rail gives way only to a nav the owner picked on record (mh2.1a4).
- Private data that must stay on the owner's computer gets a local canvas and prototype, never published (mh2.1a8).
- The company mod's 14 audit items are written down (`play/templates/company-mod.md`, UH0.1g).
- UH0.8 writes `business.md`, as business terms said it did (UH0.8a2).
- The lock no longer refuses checks that write no files: an object's `.open(...)` and a line quoted only as `.replace()` search text don't count. `Path('a').open('w')` is now caught.
- `uh-scan.mjs`: a live product with no code repo resumes at UH0.8 (`--live <url>`), and past rows aren't counted as owed.
- Fewer tokens: `design` runs on Sonnet to save, publish, screenshot or measure a page (rule 52a). The README says why each mini harness hands over to a fresh chat.
- Rule 39: no change is too small for design. A small, look-only change takes the small design pass (SH1 mh2.1a0s): `design` on Sonnet, that one screen on a new canvas version, one round of notes, then code. The standalone `/4go` straight-to-code exception is gone. Going straight to code on small changes was tried first and caused more problems than it solved.

## 2.39.1

- A new `Command:` line in `run.md` clears the old `Go:` line, and the resume card shows a `Go:` only when it sits below the last `Command:`.
- `play-registry.mjs` rejects an unknown `--` option with a usage line (exit 2) and writes nothing.

## 2.39.0

- Fewer tokens per run (rule 52). The writers `scout`, `sweep`, `goals`, `observer`, `operator` and `build` run on Sonnet. The four checkers, `critic`, `compliance`, `ledger` and `review`, run on Opus. A `build` task that touches sign-in, payments, access policies or a data migration is spawned on Opus.
- The checkers read the piece, its step's Exit lines and the files it cites, and have a turn cap (40, `review` 60). One that runs out reports `fail: incomplete`, and no verdict counts as a fail.
- `play-registry.mjs --row <label or words>` prints one row, so a step is found without reading the whole 52KB registry. A sub-step finds its parent's row.
- The lead logs the harness command you typed in `run.md` as `Command: /sh1 mh1-mh4` (and any `Ngo` as `Go: 3go (date)`). After you answer a STOP's questions and they're logged, the lead tells you to type `/clear`, then that command (`/uh` when none is logged). The fresh chat gets a short resume card from `run.md`: the current step, the `Command:` and `Go:` lines, the last Step log row and up to five open questions with their defaults.
- With client runs in `docs/clients/`, the project's own run log no longer hides them: a fresh chat at the root names every run, unless it sits inside one client's folder.
- A subagent's report delivered into the chat (`[Subagent hand-back]`) never turns the harness lock on, even when it names a command typed. Only another session's handoff carries a run on (rule 49).
- `tokens.mjs` counts an unpriced model's tokens the same way as a priced one, and the resume card reads a table cell that holds an escaped pipe.
- A compaction keeps the run's state and drops play text already read. Kickoff suggests `"autoCompactWindow": "150k"` in your own settings.
- Messages show what was done and the questions, nothing more. A sign-in or a terminal step is a WIP note, named once.
- Every message, and every STOP packet, leads with one table (Item, Status with N/4, Waits on). A done row shows once and drops off, and the numbered questions come last.
- `play/scripts/tokens.mjs` prints a project's token use by chat and agent, at list prices, to compare before and after.

## 2.38.1

- Kickoff asks whether you have your own agents for a role, and shows the `.claude/super-harness.json` to save. With none, it says you can swap one in later.
- `/harness-status` ends with "To carry on with the run, type continue.", since the chat stops after it.

## 2.38.0

- Two modes for the harness lock, set per project in `.claude/super-harness.json`: `{ "mode": "open" }` (rule 51). Locked is the default and works as before. In open mode any agent, and the main session, can write in that project without `/harness-off` in each chat. The steps, STOPs, gates and checkers don't change. README, Locked or open.
- Client work is always locked. Open mode needs `Work is for: own business` in `AGENTS.md` or the run's `business.md`, and any sign of a client keeps it locked or ends it, with the reason. Nothing on record means locked.
- Only the person switches it: every agent is refused the file in both modes, and an edit counts once they type a harness command or `/harness-status`.
- In open mode a merge needs a checker after the last project file written, whoever wrote it.
- An open run can't pass as a locked one. The lock wants a `Lock: open from <date>` line in `run/run.md` before the first write and refuses an edit that removes it, or a shell write to that file, each open step's Writer cell ends with `(open)`, and `check-run.mjs` prints `ok, open run`. It fails an open row in a client's run, or one a checker wrote.
- A merge in the same command as a write that undoes the check is refused, in locked mode too. So is a command that replaces the whole `.claude` folder or checkout, which carried the settings file with it.
- `business.md` now says who it's for as `Work is for: ...`, so the lock can read it.

## 2.37.0

- Use your own agent for a role. In `.claude/super-harness.json`: `{ "agents": { "design": "her-agent" } }` (rule 51). It becomes the step's named writer: the lead spawns it, the lock allows its writes and refuses the play's own `design`, and `check-run.mjs` accepts it in the Writer cell as `` `her-agent` as `design` ``. The steps, STOPs, exit checks, checkers and visual check don't change. README, Use your own agent.
- Every role but the four checkers can be swapped, and one agent can take several. After a swapped agent runs, or a new one is listed, a checker has to start again before a merge.
- **Changed:** `review`, `critic`, `ledger` and `compliance` are always the plugin's own. A project's own agent of the same name used to count as the checker, and could open a merge; now it doesn't, and with the lock on it can't write.
- `check-run.mjs` no longer reads "`x` as `design`" as `design` unless the project swapped it, in the settings file or in a dated § Decisions row that opens with `Swap:`. A swap found only in § Decisions is printed, so the person can say if it was theirs. `agent-scores.mjs` charges a swapped agent's steps to it, never to the play's.

## 2.36.0

- Your own agents can write while the harness lock is on. Name them in `.claude/super-harness.json` in the project: `{ "extraWriters": ["my-agent"] }` (rule 51). They write files, and nothing more: they never count as a checker or a step's named writer, and after one runs, or a new one is listed, a checker has to start again before a merge. A play agent's name, any plugin's checker name, or one of Claude's own agents is ignored with a message.
- Only the person edits that file. With the lock on, every agent and the main session is refused it, by its file tools or by shell; the lock reads a command's text, so it's no sandbox. The list is read when the lock turns on, and again when you type a harness command or `/harness-status`, which lists the extra writers and what changed. No file means the lock works as before.
- `check-run.mjs` matches the Writer cell on the agent's whole name. `my-build` used to pass as `build`.
- The README and Setup Code say how to turn on auto-update, which Claude Code leaves off for this marketplace.
- Agent and skill descriptions are shorter: about 3,260 tokens in every session, down from about 4,690 (`claude plugin details super-harness`). The step labels they listed are in each file's body.
- 14 evals for which agent gets picked. The leftover `pitch-deck` eval folder is gone.

## 2.35.0

- No step waits on a contract, a signature, a price or a payment. Building starts on a yes to the scope, then a yes to the design; marketing on a yes to the campaign; bank and payroll records on a yes to how they're handled. The firm's own proposal, contract, deposit and size tier steps are out of the public play.
- `UH0.1` opens with one light step, who the work is for and what they've agreed (`play/uh/business-terms.md`). Who it's for and whose yes counts have no default, so a client's app never passes as your own; the rest holds nothing.
- SH1 mh1.3 is the scope and running costs. SH1 mh1.4 is the Build Hub and decks, beside mh3. SH2 d1 to d4 and SH3 mh1.0b4, b5 and c2 are out; § Old labels in each harness's README says where each went. The run folder moves on the go: SH1 mh2.4c4, SH2 mh2.2g or SH3 mh1.0c4. With SH1 in the mix, `operator` picks SH3's size at SH3 mh1.0a6.
- SH2's buyer is the business's customer everywhere: the referral and ask ledger pages work the client's own referrals, in the client's CRM.
- A run already going keeps every passed step. An old row for a removed step is history to `check-run.mjs`, `uh-scan.mjs` and `agent-scores.mjs`.
- `play-registry.mjs` fails on a line that makes building, launching or merging wait on a paper or a payment. It catches the common ways of writing one; `critic` reads for the rest.
- `check-run.mjs` now checks the last skill on every step's Skills line. It used to read the STOP line as part of it, and a "when" there made that skill optional, so an old run may show a miss it hid before.

## 2.34.1

- Four hygiene modules and the discovery detail page gave commands with a path that's only filled in on a skill's own page, so they failed in an installed copy. They now say `<plugin>`, and each skill's page gives the real path to put there. `kickoff` fills the same mark in a new project's `AGENTS.md`.

## 2.34.0

- Questions are asked less, in the right order, about the work in hand (rules 14 and 48, and one new page, `play/questions.md`). The idea is worked first. Then one message: the deciding question, its follow-ups under the answer that needs them, each with today's process and a default. A question the current work can be finished without is set aside under its topic, and comes back when that topic is the work.
- Only an instruction starts work. Talk gets a short answer, an example only explains the point, and unclear counts as talk: "do it" starts it.
- A quick idea, one a day at most, can be answered or left for the weekly list. Type `weekly review` to see every weekly and set aside question in one list. `/4go` never answers any of them.
- A side chat: a separate session for a concept that needs more than a short answer. It's offered, never opened unasked, changes nothing, and ends in one line to take back.
- `run.md` gets § Decisions beside § Open questions: what was decided, what it changed, and what it replaced. Nothing is erased. A run from before this moves its open rows over at its next batch.
- `check-run.mjs` flags a missing column, a row that doesn't fit its header, a number used twice, a blank cell, an unknown topic or state, and a broken link in those two tables, and counts the late, set aside and weekly rows. `--questions` runs only that, on a `STATUS.md` too. A run without the tables prints "old list" and passes as before.
- `uh-scan.mjs`: `/trueup open`, logged as `TU open`, and a run of some lanes, logged as `TU only <lanes>`, no longer count as the month's true-up. Closing access reopens when a later re-run fails.
- The `trueup` and `uh` skills are under 100 lines, with the detail in a reference file each.

## 2.33.0

- SH4 is now Assurance, four checks on anything live or being delivered: mh1 True-up (did we deliver everything they asked for, and the monthly check-in), mh2 Security (and closing access when a client leaves or takes over), mh3 Hygiene (the setup) and mh4 Process adherence (the runs). It replaces Retain and expand. The true-up and check-in run monthly, the rest in a quarter pass. The steps it links to log under their own labels; `play/sh4/README.md` § Old labels says where each old step went.
- No contract, rate or payment condition starts or stops SH4. Known gap: an existing product with no signed contract is still sent to UH0.0 by UH0.8, until the contract wording in UH0 to SH3 is cleaned up in a later version.
- Our own machines and agents get the same quarter pass, in a run of our own (`docs/sh/runs/own/run.md`).
- `requests.md` (FB8 and FB9 in the feedback loop) replaces the SH4 support log, for every client. The true-up reads it, so a logged ask isn't called missed.
- `uh-scan.mjs` shows what's due and what has never run: the check-in, the true-up, the quarter pass and our own quarter, which never stands in for a product's run. Software that was live before its run file owes its first sweeps and true-up now.
- "quarter YYYY-QN" and "month YYYY-MM" in a Step cell: `check-run.mjs` and `agent-scores.mjs` read each period as its own pass, so a failed quarter shows under its quarter and never reopens a closed step.
- `uh-scan.mjs` reads the Step log with `check-run.mjs`'s own readers: each checker's last verdict counts, ranges and lists count each step, a step only mentioned doesn't, and an SH4 label dated before 2026-12-26 is an old label.
- `/hygiene`: a tool no step needs, and a job or connector that serves no step or business task, are findings. `/trueup`, `/hygiene` and `/observe` open with one plain sentence on what they check. `/sh1 mh4.1` runs again on a closed build.
- SH1 mh4.2d4: the month's bill for each service is read against its cap.

## 2.32.0

- Agent scoring. `/observe agents` runs `play/scripts/agent-scores.mjs`, which reads the runs' Step logs and shows each writer agent's first pass rate with its count, repeat lessons and minutes, then says whose instructions to fix next, or that it's too close or too few to call. The play's own mh4 runs it each quarter on the steps since the last report. It never edits an agent.
- A collaboration score: how often steps two agents write together pass on round one, beside each one's own rate, and the share of fails that were handoffs.
- Checker misses: SH1 mh4.3 § What broke is now a table naming the step and the checker that passed each break. The script counts those, and what a true-up's recheck found.
- Rule 38(f): from 2027-01-01 a verdict carries its round, a fail its reason (work, logging, handoff), and the Lesson cell is never blank. `check-run.mjs` flags a new row without them and a fail with no pass after it, and reads only numbered verdicts where a cell has them. Older rows aren't held to it.

## 2.31.2

- Recording: notice given out loud is the default, from the app's announcement or a person, after checking the state's law. A missing spoken yes no longer keeps a call, its notes or its items out of the CRM.
- SH1 mh4.2 h3, j1 and j2 now block.

## 2.31.1

- The Build Hub's security line says the checks don't cover the whole CIS standard. CIS Controls® carries its mark and an independence note in SH1 mh4.2, the README and the Book.
- The incident plan's call list adds the police.

## 2.31.0

- The security sweep (SH1 mh4.2) carries CIS Controls v8.1 numbers: each line names the safeguard it matches, the first group that asks for it, "near" for a partial match or "none". Numbers and a link only, since CIS licenses its text. Say "mapped to the CIS Controls", never "certified" or "compliant".
- New sweep lines: keys the browser can see, hosting env vars and the AI key (mh4.2a4 to a6), reads with no session and stored files (c3, c4), backups, a tested restore and data kept (f), the build's own logins (g), the site (h), the code (i), AI (j), and logs, domain and incident plan (k). A line marked Blocks must pass before the step closes; any other finding gets an owner and a date.
- `templates/incident-plan.md`: one page per client, with the client's own contact and backup.
- The client mini gets a security check (ms1 to ms5): reach, Screen Sharing, spread, SSH keys and open sessions. SH3 stack security gets the computers (ss7) and the one page everyone with a login reads (ss8).
- The Build Hub shows one line once the sweep has closed (hub8a). Removing access or changing a security setting the sweep turns up is a gate. `review` checks the Blocks lines and the wording.
- A build that went live before this version runs mh4.2 once more.

## 2.30.0

- `/4go`, the shorthand as a real command (`skills/4go`). It takes the work in hand to ship stage 4, live, with no check-in per stage. It first works out which case it's in: a super harness run this session is on, always first (after the SH1 mh2.4 STOP it runs SH1 mh3; a change named in that message is drawn and shown before any code), questions waiting for a yes, a change named in the message, or unfinished work. `/4go all` takes everything in flight in the session.
- The yes covers only what was shown or asked, and never a gate. At a client's STOP it relays the client's approval: with no yes from the client on record, it asks for it. When the firm owner's own brief for the run, or an `overrides.md` line, makes the operator's `4go` the yes for that STOP, it takes it and logs it that way. Words from a call never count as that line, and the contract, a price for new work and every gate still hold.
- A standalone change on a client's app needs a signed contract and to be in its scope. It stops before code and suggests `/sh1` when it needs a migration, a new permission, an integration, an automation, money, a new surface or many screens. A small one still gets a branch, a PR, `review`, and a look at the live domain.
- The harness lock is unchanged: a standalone `/4go` doesn't turn it on, a lock already on stays on, and carrying on a run turns it on through that harness's own skill. Rule 51 says so, and a test holds it.
- Rule 39 has one exception, for a standalone `/4go`: one small, look-only change on one screen, on data that already exists, may go straight to code, and the as-built pass (SH1 mh3.4c) updates the canvas once it's live. Everything bigger, and every change inside the run a session is on, still goes design first. `lanes.md`, mh3.4c, `build` and `review` match.
- The comms loop gets CM.5, Start the build. Every call lands in the CRM first, however it was recorded. The client's own mini watches the CRM for that client's calls and opens one session per call: SH1 mh1 and mh2, one STOP with the design link and one numbered question list, then `4go` takes it live. Work agreed on a call the operator was on is approved unless they said to hold it (CM.4b1); a held item goes on a concept epic and never blocks the rest. The STOP is there to see the work and fix it: the packet shows everything about to ship, screen or not, and `4go` ships what was shown.
- The true-up covers code too (TU2f, TU3b). Every open PR and unmerged branch in the client's repo is listed, tied to the ask it builds, or flagged orphaned, each with a recommendation: finish, close or ask. It never closes a PR or deletes a branch on its own. `trueup.mjs` fails a list that drops one, ties one to nothing or gives no reason. A true-up from before this shows "never read: code" until its next run.
- The lock catches a harness command that ends the message even when "not", "if", "when" or "type" comes earlier in the sentence ("the menu should not scroll when the keyboard opens /sh1"). Words right before it that are about the command ("don't use /sh1") still leave the lock off.

## 2.29.0

- The harness lock (rule 51, `hooks/lock.ts`). A harness command turns it on for the session, in any case (`/SH1` too), and so does a rule 49 handoff that names one. A question about the harness, or "don't use it", doesn't. From then on the main session can't write a step's files, with a tool or in the shell, and neither can a `general-purpose` helper or a fork: only the play's own agents can, the project's own `.claude/agents` of the same names included. The refusal names the registry and the agents to spawn. If the lock can't turn on, the command is refused, never run unlocked. With no harness command, a session is untouched.
- The lead keeps the run's records and the files of the steps the play gives to the session (UH0.1, the client mini, SH4 mh1.4 and mh4.4); rule 51 lists them.
- Nothing merges to main before a checker agent has started since the last `build` or `db` agent. It counts a start, not a pass: the Step log still holds the verdict.
- Only the person lifts it, with `/harness-off`. `/harness-status` and a notice after each answer show which agents ran and how many writes were refused. The harness's own repo is exempt, so the play can be maintained.
- Rule 38's flex (a Pilot push, or the firm's own run) now needs that `/harness-off` first.
- What it can't see: a shell command that hides its write, a script that was already on disk, a file written through a connector, a commit made straight on main and pushed, and whether an agent called its skills. `check-run.mjs` still checks the skills from the Step log.

## 2.28.0

- The true-up, `/trueup` (`play/uh/trueup.md`, TU0 to TU9): search agents read the client's email, call logs, design artifacts and record (scope, feedback, chat), every ask lands in one master table, each is checked in the live app, and the open ones come back with a fix, an owner and whether anything was tracking them. A later decision by someone with the say on it replaces an earlier ask, by name. Each miss names the leak that let it through and the agent, skill, mod or capture change that stops a repeat. `/trueup mail calls` runs some lanes; `/trueup open` re-checks only what's open. It builds and sends nothing before a yes.
- `/sh1` runs it on its own after SH1 mh4.2; SH1 mh4.3 doesn't start without it, and its leaks ride in the SH1 mh4.4 STOP. Rule 50.
- New agent `sweep`, the search agent: one lane each, read only, with the session's connectors, which `scout` doesn't have. `scout` writes the table; a second, fresh `sweep` repeats ten live checks for `review` to judge; `critic` checks the rest. Its read only rule is an instruction, since the connectors it holds can also write.
- `play/scripts/trueup.mjs` fails a table that drops an ask, marks one done without a live check, leaves an open one with no fix, owner or leak, or has a lane nobody ever read. Test: `test-trueup.mjs`. `check-run.mjs` now checks a TU row's writer, skill and checkers.

## 2.27.0

- Lessons from a full build's upskill, now in the play. Every writer agent ends its hand-off with an "Exit check:" block, one line per Exit line, met or not met with its evidence; the `uh` skill passes it to the checker and has a session that writes a step write one too, and `critic` fails a hand-off without one. The step template asks for it too.
- Rule 38(b): nothing a step wrote reaches the owner before its checker passes. A question still does (rules 47 and 48).
- Rule 49, one phase per lead: the main session runs one mini harness (or the UH0 front door) and hands the next to a fresh session with a handoff under 40 lines that names the command typed, its stop point and any `Ngo`. The lead starts that session itself, never waits on a person for it, and carries on in the same session if it can't. `uh` and `/sh1` to `/sh4` say so where they run a range.
- `check-run.mjs` flags what a Step log admits to: a skill logged "`x` not called", a writer logged as "not `scout`", a logged rule 38 miss or "main session wrote", and a `/skill` on a Skills line that was never called. New fixture and `test-run-misses.mjs`. An old log can show new misses.
- SH1 mh4.4: each skill or agent change names the file that loads for the repo, and the rule 28 Exit line says how it's checked. SH1 mh4.1c1: a test that passed only on re-run and a fallback that fires on every call are debt rows. SH4 mh2.1a0: the liveness signals are read each business day, and a miss is a support row the same hour.
- Lessons L-013 to L-020. The `uh` skill's Step log line now takes the id from `lessons.md`, and a repeat reuses its id.
- `observer` writes its note to the run folder, the `observe` skill's path. `ledger` reads each source once, no file more than 3 times. `recap` renders in a scratch folder of its own, so two agents never share one.
- From a build audit, eight changes to how a build is ordered and closed:
  - SH1 mh4.4 stays open until every approved change names the plugin version it shipped in (or its commit, for a mod or a repo's own agent file).
  - A price, pay or task rule still open at the contract is never decided by its default: its epic waits for the owner's own sheet and the next one goes first (UH0.6j, rule 14).
  - `goals` names the person who uses each task in week one; with no name, it goes on the cut list.
  - SH1 mh1.2a2: the smallest release that gets the 90 day line's users signed in and working goes first, and no other app or site starts until they are. The SH2 launch waits for the same thing; when those users only come from the launch, it waits for the system to be live instead (SH1 mh1.1l4, UH0.3 § The order, SH2 mh2.3 Entry). This replaces "system first, site work after"; the plan template and the mh1.2 Exit match.
  - The owner opens one full record and each main list in the prototype at the walkthrough, before the freeze (mh2.3b1), and the walkthrough is booked when the prototype starts (mh2.2b5).
  - Every list uses the build's one shared table, made first; a page never styles its own rows (mh3.1a5).
  - No outside service is wired until its account, key and spend cap exist and one real call has worked (mh3.1a9). Rule 6 now says the cap comes before the wiring.

## 2.26.0

- Design rules, two new sections under Navigation, folded into rule 18. Every screen a user reaches below the rail shows a `Back` button, the word in the build's own button style at the top left, never a bare arrow or the browser's back; it returns to where the user came from, or the parent from a direct link. A link that shows a detail, quick view, short form or confirmation opens in place as a modal or card with a `Close` button, keeping the page's place; a new URL only for a full workspace, a multi-step flow or a view people share or bookmark. The `design` and `review` agents check both.

## 2.25.0

- Rule 48 answers `LO` and `DQ`. `LO` (leave open): the question stays in `run.md` § Open questions marked LO with the date, work goes on around it, and the epic can't close, no checker sign-off and no merge, until it's answered or dropped. `DQ` (delete question): the question is dropped, logged with the date, and the agent builds without it. An agent never closes an LO itself or treats its default as the answer, and asks each LO again once in that epic's next batch. Rule 22's checker refuses sign-off with an LO open. Both in the glossary's Shorthand.

## 2.24.0

- Rule 48, build, don't converse: a build session never drifts into conversation; discussion and brainstorming go to a side session, and the build takes back only the decisions. An agent that needs answers compiles every question for the epic first and asks them in one message: a numbered list, one line each, each with its default and tied to the epic's end goal, never one question per turn. The person answers by number or asks for more on any one. Concrete choices go in the option box. A question that doesn't move the epic toward done isn't asked; technical calls stay the agent's, logged (rule 14). Wired into rule 14, `uhgo`'s "ask" (skill and glossary), the STOP packet (recap1), and the `build`, `scout`, `marketer` and `operator` agents.

## 2.23.0

- Rep comp and the rep agreement, a new SH2 device (`play/sh2/rep-comp.md`, rc1 to rc10), opened at SH2 mh1.2f once the offer has a price and set at the mh1.4 STOP. Seats (setter or SDR, closer or AE, both, referral partner, manager), sourced industry benchmarks per seat, the split by lead source (self generated, setter, company lead, referral), a money test per tier and source against gross margin (a flag past half the margin), earned and paid rules, bonus options with `compliance`'s read on contractor status (rates that pay more, never quotas; the ABC test states weigh more), low, middle and top pay scenarios, the outward pay samples every job post and earnings page uses, and the rep agreement outline. Writer `operator`; checkers `ledger`, `compliance`, `critic`.
- SH3 mh2.3c and the talent funnel link it for sales seats, never a second copy. SH2 mh1.3b names each seat's pay there; the mh1.4 STOP packet carries it.
- The play index says plainly the play isn't legal, tax or financial advice.

## 2.22.0

- SH2 runs **Sell, Market, Train, Learn**, sales first: the client's own sales words close before a campaign amplifies them. mh1 Sell is buyer, offer, then two new steps: mh1.3 Sales scripts (the old sales playbook device, promoted to a step, with a version the training certifies against) and mh1.4 Sales deck and objections, the client's own deck for its reps in its UH0.7 look (`marketer` words first, then `design`; `critic`, `compliance`, the rule 40 visual check), with a STOP where the client approves the scripts and the deck and picks the UH0.7 look. mh2 Market is the campaign (old mh1.3), timeline and metrics with the campaign STOP (old mh1.4), Launch (old mh3.1 Deliver) and Follow up (old mh3.2); the testimonial and referral steps become devices opened at mh2.4h and mh2.4i.
- The deal, `SH2 d1` to `d4`: the firm selling the engagement (pitch, proposal, contract, payment and hand-off, the old mh2) leaves the mini harness numbering, so nobody mistakes it for the client's own sales. It runs after the mh2.2 STOP and before mh2.3 Launch. In a combo with SH1, SH1 mh1.3 and mh1.4 stay the one proposal and contract and d2 and d3 don't run. The registry lists the deal between mh2.2 and mh2.3, and `check-run.mjs` checks `SH2 d1` rows.
- mh3 Train, new, the client's LMS (learning management system): mh3.1 The LMS (a Training page in the client's CRM built by `build` in SH1 mh3, or a stand-in logged in `run.md`), mh3.2 Lessons (product lessons from SH1's results, one script lesson per stage, deck lessons, videos through the AI media pipeline), mh3.3 Quiz and certification (a STOP: the client owner takes it first and approves the pass bar; `certifications.md`), mh3.4 First live leads (two weeks scored stage by stage against the funnel sheet, a retrain lesson for any stage under its rate). Until a seller certifies, only the owner works leads.
- Rule 32's one copy (nobody takes live leads before passing their certification) moves to SH2 mh3.3. SH3's talent funnel tf5 and People mh3.2d link it for sales roles and keep their own go-live check for every other role.
- Old labels: `sh2/README.md` § Old labels maps every SH2 label before 2.22.0 to its new address, so an old run log still reads (rule 30). `check-run.mjs` reads SH2 rows dated before 2026-12-24 through the same map; `test-sh2-labels.mjs` and its fixture check both. Every SH2 label across the play, agents, skills and evals was moved in one dictionary pass, since the old and new labels collide (old mh2.1 is the Pitch, new mh2.1 is the Campaign).

- Team setup, new (`play/uh/team-setup.md`, team1 to team7): the owner first, right after UH0.1 and before UH0.2, with their own machine, accounts and a `/uh` ok date; then every person as one of three kinds (runs the agent, uses the build, sells), each with what they need; every invite and access grant is a gate. Output `team.md`. The play index and the kickoff `AGENTS.md` template carry the command card.
- Commands, new skills: `/sh1` to `/sh4` run a super harness from the run's next step to its end, or to a stop point: `/sh1 mh2` runs through the end of mh2 (SH1's design freeze) and stops; `/sh1 mh1-mh2` and `/sh1 mh1.3` work too. Claude Code can't name a command `/sh1.mh2`, so the stop point is an argument. `/team` runs team setup. STOPs and gates hold on every command.

## Outside the plugin, 2026-12-23

- `book/`: the source of the Super Harness Book and its 11 translations, one line per string, with the scripts that find what an English edit changed, check the new lines, build the pages and test every language in Chrome. No plugin change, so no version bump. How to update the Book: `book/README.md`.

## 2.21.1

- GitHub sign-in at the mini, spelled out (mini4a1 to mini4a3): the owner's browser first, which key to pick, where the one-time code is when it's missed, the `ssh -T` proof, and moving an old `https://` clone to SSH. The Book's Remote Access page has the same steps as section 8.

## 2.21.0

- client-mini.md matches the Book's Remote Access page (v6.1). mini1a: the machine is renamed before Tailscale and Claude sign in; Screen Sharing and File Sharing go on through the i button, open to all users of the Mac, not only administrators; full disk access for all users only on a mini with one owner; Remote Login stays limited to the one login that runs Claude. Labels checked against Apple's Mac User Guide.
- Remote Control and Claude Duet, mini4d and ra2: the "Continue and start new sessions" setting, the Folders list, Claude in Login Items, then the Duet steps (the laptop icon at the bottom right, scroll to the bottom, click the machine, new session), the way in without Duet, and what to check when a machine isn't listed. A table names the four doors into a mini and what each needs.
- `check.sh` gets a `file sharing` row (port 445), and its sharing rows say that who is allowed isn't checked. After the next `connect.sh push`, a mini without File Sharing shows NOT READY until it's on.
- A client's mini on the operator's tailnet is tagged and closed off (ts1a). Tailscale's default policy lets every device reach every other, so an untagged mini could reach the operator's laptop and other clients' minis. ts3 no longer calls that default unconfirmed.
- Order and handover: the Folders list and the laptop preset come after the repo is cloned (mini4f); the ssh token has its own step (mini4d3) and is left out of `claude remote-control`, which refuses it; mini2 covers Tailscale on the laptop and a fresh snapshot; handover signs the operator's Claude account out. Exit tests the screen and files as a login that isn't an administrator.
- The kit: `push --strip-names` stops when the client name list is missing instead of skipping silently, and bootstrap's own check honors `MINI_NAME`.
- Corrected: after a restart with FileVault on, someone types the password at the screen. The step used to say Screen Sharing would do, but remote doors may be shut until then.

## 2.20.1

- client-mini.md ts1 matches how minis are run: every mini sits on the operator's own tailnet while the operator runs it, signed in with the operator's own account, never a seat on the client's email domain (a second tailnet to manage, and the client's email admin can take it away). It moves to the client's tailnet only at handover or when the client wants their own (ts4), done at the mini, since switching accounts cuts the Tailscale path; Tailscale's docs name no console transfer between tailnets. ts2 now covers a mini already on the client's tailnet.

## 2.20.0

- Tailscale ownership and client access, client-mini.md ts1 to ts5: a client's mini joins the client's own tailnet, signed in by the client, so nothing moves at handover; the client shares that one machine to the operator (Machines, the machine's menu, **Share**, by email or invite link), which reaches only that machine and can't connect back. The client is never added as a user on the operator's tailnet; when they need remote access to a mini still on it, the operator shares that one machine to them and they use Screen Sharing as their own macOS user. A mini that started on the operator's tailnet moves to the client's before handover, a step the client signs in for. Revoking a share: **Revoke invite**. Labels checked against Tailscale's sharing docs; the default access policy and the macOS app's sign-out wording are marked unconfirmed. The operator's own mini is never shared to a client.

## 2.19.0

- One name per mini: know the login and you know every name. The computer name, local host name, host name, Tailscale machine name and ssh alias are all `<login>-mini`, or `MINI_NAME` in `client.env` when the login can't be the slug (a login is never renamed: that moves its home folder). The admin block renames the machine with `scutil`; `check.sh` fails `one name` and `tailscale name` until they match; `connect.sh host` notes an alias that doesn't follow the rule; `connect.sh screen <alias>` opens Screen Sharing as the mini's login. client-mini.md § One name per mini, nm1 to nm4. First check on the three minis: one already matched on Tailscale, none on all three local names.

## 2.18.0

- Efficiency chapter, `play/efficiency.md`: batch features onto one branch and one PR (rule 44), and an ignored build step that builds `main` always and a side branch only on a `[preview]` commit, so a batch gets at most one Preview. The trade-off is stated: each PR is bigger and slower to process, and the operator measures throughput as roughly doubled. An urgent fix ships alone. Rule 27, SH1 mh3.2b2 and mh3.3 now ask for a Preview only on a PR that touches a page; the `build` agent and the hygiene `runs` module point at the chapter.
- Remote access, `play/uh/client-mini.md`: ra1 to ra5 reach any mini from the laptop (one ssh alias per mini over Tailscale, an online check in Claude Duet or `tailscale status`, sessions from the Claude app's SSH connection, an identity check before a push, the terminal named on every handed step), and om1 to om4 set up the operator's own mini on the operator's own tailnet, every login the operator's. The kit README points at both.
- Ship stages 0 to 4 in the glossary (stage 0 Discovery, scope, design was missing), and rule 3 names the stage on every finish, handoff or status, not only from SH1 mh3.

## 2.17.1

- The client mini kit sets up an Intel Mac, where Homebrew no longer installs. On `x86_64` (Rosetta excluded), `bootstrap.sh` leaves Homebrew out of the admin block and installs node LTS, pnpm, vercel, Claude Code, gh, supabase, direnv and jq from official x86_64 builds into `~/.local`, no sudo. `check.sh` shows brew, psql, ffmpeg, docker and colima as INFO there, with Docker Desktop for Intel as the route to `supabase start`. client-mini.md mini0a: an Intel mini works, Apple silicon stays the default. Tested on timo-mini: tool rows all PASS or INFO.

## 2.17.0

- Rule 47, a legal read on copy: the `compliance` agent reads the words of every outward piece (word sheets, emails, posts, scripts, proposals, job posts) before design or sending, and sorts each finding into must change (with its source), the owner's call, or can't confirm. Only a must change edits the copy. The other two go to the owner as questions and never onto the piece, so no precaution ships as if it were a decision. Added as a checker at SH2 mh1.2, mh2.1, mh2.2, mh3.1, mh3.2, AI media, UH0.7 campaign boards, SH1 mh1.3 and the SH3 people, talent funnel, buyer support, pipeline and entry steps. The session running the step asks the owner that day, and the piece waits for the answer. The registry lint fails a copy step without the checker.

## 2.16.0

- Rule 46, words first: in SH2, and on recruiting pieces in any harness, the `marketer` agent writes every piece's words for one named avatar, with `marketing:draft-content` and `design:ux-copy`, before `design` lays anything out. `design` adds no lines of its own. Details the avatar doesn't need, and anything about the business's internal state, are cut; terms and limits on a claim stay. `critic` reads the finished piece as the avatar (design rules § Words first; SH2 mh1.3, mh2.1, mh3.1, AI media; UH0.7 campaign boards; the `design`, `marketer` and `critic` agents; the `deck` and `directions` skills). The registry lint fails an SH2 step where `design` writes without `marketer` and the copy skills.

## 2.15.0

- Rule 44, batch PRs: several features handed over together go on one feature branch, one commit per feature, one PR into main, so Vercel builds one Preview instead of one per feature (SH1 mh3.1a3, mh3.2b1, the `build` agent).
- Rule 45, migrations in the repo: every database change is a file in `supabase/migrations`, in the same PR as the code, never clicked in the Supabase dashboard; applied live with `supabase db push` so the live history carries the file's own version (SH1 mh3.1a6 and its exit, the `build` and `db` agents).

## 2.14.0

- Hygiene gets a ninth module, `focus`: builds with no locked goal, asks from calls built without a goal check, the operator's approval queue, WIP lists nobody walks (scattered tables, Active over 15, rows over 14 days), session sprawl, scheduled runs that make work, and aging PRs. `focus_scan.py` counts it per build from each STATUS.md on origin/main and `gh`. First laptop run: State Mint 52 WIP rows, 47 on the operator, 20 older than 14 days.

## 2.13.6

- Plugin icon: the State Mint wordmark (STATE over MINT, each line the same width) in Micro 5, black on white, 1024 px square, at `.claude-plugin/icon.png`.

## 2.13.5

- The client mini kit moves out of the plugin to `mini/` at the repo root. It reads the Claude token and installs into `~/.claude`, which the Claude directory refuses inside a plugin, and only the operator needs it. `play/uh/client-mini.md` now says to run it from a clone of this repo; the scripts find their own folder, so nothing else changed.

## 2.13.4

- MIT license (LICENSE at the repo and plugin roots), and the manifest names its author, homepage (the Super Harness Book), repository and license: what the Claude directory asks for before a plugin is submitted.

## 2.13.3

- `runs_scan.py` no longer crashes on a machine without tmux; it says "not installed" and the run goes on.
- `kit_scan.py` stops calling two kinds of paths dead: a file name prefix a skill writes to (`observation-`) is skipped, and a path labeled for another machine (on its line, its paragraph's first line or the heading above: "On the mini" on the laptop, "laptop only" on a mini) is listed as "(other machine)". On the laptop, 4 false dead paths went away; the zlocal skill's 2 mini paths now read "(other machine)".
- The purple Hygiene button moves out of the chat into the Super Harness Book, beside Install, Setup Code and Agents: it copies the run prompt. The plugin keeps `/hygiene-panel`, which opens the progress pane and now keeps reading progress.json while open, so a run pasted in after it opened still shows.

## 2.13.2

- `critic` checks that a step the `design` agent wrote carries its rule 40 visual check verdict (it reads words, so it never passes a screen itself). Carried from the operator's local copy before it was retired.
- Discovery reads the operator's own `~/.claude/pricing-examples.local.md` when the machine keeps one.

## 2.13.1

- Hygiene logs and `progress.json` move to `~/.hygiene/`: a headless run was refused writing under `~/.claude/` (a sensitive path), so its log never landed.
- `kit_scan.py` follows a path with a space in it (`~/dev/<Two Words>/...`) instead of flagging it dead: 23 false dead paths on the first laptop run.

## 2.13.0

- The hygiene harness (HH): `hygiene` skill, eight modules (space, runs, files, memory, agents, skills, crm, prompts) and four read-only scripts, with a device step `play/uh/hygiene.md` naming the writer per module (`operator` space, runs and files; `observer` memory, agents, skills and prompts; `scout` crm) and `critic` on the decision list. Logs go to each machine's `~/.claude/hygiene-log/`, never into the plugin. `kit_scan.py` takes plugin roots to lint a checkout.
- Hub and spoke: `sh-propose` files a play change on any node as `~/.sh-inbox/YYYY-MM-DD-<slug>.md` (no push, no credentials); `sh-sync` on the hub collects them over ssh, applies them on one branch, has `critic` check them, ships, marks each done on its node and updates the plugin there. The play's own mh4 runs both.
- The Hygiene button: a purple button above the prompt (white label, 8.7 to 1) runs the hygiene skill and opens a panel fed by `progress.json` (`scripts/progress.py`): module, what it checks, status, found, fixed, open, then the decision list. `/hygiene-panel` reopens it.
- `uh` skill under 100 lines (110 before), nothing dropped.

## 2.12.0

- Client mini kit: the build loop is part of the kit (`mini/loop/`, phase `loop`). The worker runs in tmux session `build`, starts at login (`mini.buildloop`), works `.claude/build-queue/` in the repo (`LOOP.md`) and stops after three quick exits, texting `OPERATOR_PHONE` when it's set. `LOOP=0` in `client.env` turns it off; a loop already set up on a mini is never replaced. `tmux` joins the Brewfile.
- Client mini kit: phase `quiet` turns the screen saver off, and the check fails on an aerial or default wallpaper, so a build mini's login and lock screen show a still picture, not video (client-mini mini4g).
- `check.sh` fails when `~/.claude/settings.json` lacks the kit's hooks or deny list, which a partial `bootstrap.sh claude` left unnoticed before; and reports tmux, the build loop, the screen saver and the wallpaper.
- Client mini kit: Docker via colima in the Brewfile and `bootstrap.sh tools`, so `supabase start` works on every build machine.

## 2.11.0

- `uhgo`: one shorthand on any machine. `play/scripts/uh-scan.mjs` checks the machine and the run first (one PASS, FAIL or INFO row each): the plugin installed and current, the play readable, any user copy of a plugin skill or agent whose paths don't resolve on this machine, the archived v1 skills, the repo behind origin, the git author against the owner's email (`--git-email` or the kit's `client.env`), `run.md` and its current step, the last date of each recurring step. It also reads runs kept in the firm's `docs/clients/` and `resume.md`. Its `next:` line names the step (UH0.8 Resume, UH0.0 or the run's current step) or asks one question. The `uh` skill fixes what it can, then runs every owed and due step; STOPs and gates hold.
- UH0.8 Resume (`play/uh/uh0.8-resume.md`): for a signed client with no run file. It writes `run.md` and `resume.md` from evidence pasted in, marks each earlier step met, past or owed by a closed table, and lists the recurring steps due. A STOP counts as met only on the decider's own words to that question; a moot client STOP goes to the firm owner. The objective carries over only with the client's dated yes; otherwise UH0.2 runs next. Rule 30: a step UH0.8 marks met or past isn't rerun. Rule 37: a resumed client owes only what UH0.8 doesn't mark met or past. UH0.1i fills the CRM for a resumed client.
- One run folder rule, in the glossary: after signing, `run/` in the client's repo when there is one, in any mode; `<run>/sh3/` moves only when SH3 data handling dh2 allows. SH1 mh1.4a7, SH2 mh2.3g and SH3 mh1.0c4 move it.
- Client mini kit: `snapshot.sh` leaves out the plugin's own skills and agents and the v1 skills, since a copy beats the plugin and its paths point at the operator's laptop. `bootstrap.sh` prints a FAIL when a marketplace or plugin doesn't install, where before it failed silently. `check.sh` runs the scan.

## 2.10.2

- Client mini mini2: the Claude app's SSH connection uses the ssh alias `connect.sh host` writes, and a preset on it replaces the laptop's local preset for that client. `connect.sh host` prints the step.

## 2.10.1

- `snapshot.sh` never takes a `*.local.md` file or a CLAUDE.md import of one, so the operator's machine map, prices and other laptop-only notes stay off a client's mini.
- Discovery detail: no client named.

## 2.10.0

- Client mini (`play/uh/client-mini.md`): the client's own Mac mini as the build machine, after SH1 mh1.4 and before mh3.1. Decisions at stage 0 (hardware, whose tailnet, the macOS account, the Claude account, iOS and the Apple Developer membership, spend), the client's 20 minutes at the screen, the admin block, the sign-ins, Xcode and a TestFlight key that lets Xcode manage signing in the cloud. The agent never types a password, Apple ID, code or key.
- `mini/` scripts: `snapshot.sh` freezes the operator's Claude Code setup (stops on anything shaped like a secret, lists files naming a client), `connect.sh` makes the access key, the ssh alias and pushes the kit, `bootstrap.sh` runs phases that each skip what's done and installs only missing tools (a machine's own node is never replaced), `check.sh` prints PASS or FAIL per item.
- Logins that work over ssh: gh with a file token, Supabase and Claude tokens in mode 600 files, since the keychain opens only in the GUI session. Env comes from `vercel env pull` as the client, so no secret file travels from the laptop. A heartbeat writes `~/mini-health/heartbeat.json` every 15 minutes.

## 2.9.0

- Time on every run (rule 38e): each Step log row from 2026-12-07 carries Start and End clock times (HH:MM, UTC offset in the header). STOP rows run from the packet to the answer; a "waiting:" row marks a wait mid-step; open rows say pending; `~` marks a backfilled time.
- `play/scripts/check-run.mjs` fails missing or impossible times and prints a `time:` line: wall clock, agents busy, agent work (parallel rows added up), waiting on a person, and time no row covers. `--json` gives the same row by row, for analytics.
- A fixture run (`play/scripts/fixtures/run-times.md`) and `play/scripts/test-run-times.mjs` check the math: midnight, a two-day STOP, a wait inside a step, swapped times, open rows.
- `uh` skill and `critic` check the times; the business map's time per node reads the JSON.

## 2.8.1

- `uh` skill: how an agent name resolves (project, then home, then the plugin; none means stop), skills called with the Skill tool, the rule 38 flex, the rule 40 visual check, the rule 35 override, and rule 30's no skipping. The Book's new Agents tab prints this skill word for word beside the registry.

## 2.8.0

- Step registry (`play/step-registry.md`): one generated row per step with its file, Runs in and Entry, writer, checkers, skills, tools, templates, design, STOP and output. Built by `play/scripts/play-registry.mjs`, which also lints the play: headers and sections, an Entry on every step, agents and skills that exist, the rule 40 visual check wherever `design` writes, a STOP packet and recap for every STOP, label order and duplicates, a file read before the step that writes it, dead links and dashes. `--check` fails on a stale registry. Never edit the registry by hand.
- `uh` skill: routes any play question or client situation to its step by label from the registry, names every writer and checker, loads only what the row names, runs one step under rule 38 and logs it. Every run starts at UH0.0.
- 12 routing evals (`evals/`) for `claude plugin eval`: new client, no entity yet, cookie banner, feedback button, first hire, label meaning, meetings, next step from the log, pitch deck, price, speed sweep and the Stripe live gate. All 12 pass with the plugin.
- Play fixes the lint found: STOP packets and recaps on SH1 mh1.4, mh2.4, mh4.4, SH2 mh2.2, mh2.3, mh4.4, SH3 mh2.1 and the play's mh4; Entry lines on Setup Code, the Build Hub, the play's mh4 and the scoreboards; the SH1 scoreboard as a step with its own Exit; label order in SH1 mh1.3 and mh2.4.
- `crm-setup`: runs at UH0.1, right after the UH0.0 profile.

## 2.7.0

- Business setup (`play/uh/business-setup.md`, business map node 25, UH0.4h): SU1 to SU9 for the entity and EIN, registrations and sales tax permits by nexus, the cap table (83(b) within 30 days of transfer, S corporation election), the bank account, books, Stripe (test mode first), the domain at Namecheap with DNS to Vercel and email with SPF, DKIM and DMARC, account ownership, and links to insurance, IP and cookies. Each piece is done or owed before a named step; forming, opening accounts, filing and going live are the client's click (gates.md).
- Cookie consent template (`play/templates/cookie-consent.md`) and T9 in terms compliance: Accept all, Reject all and Customize at equal weight, nothing optional before a choice, Global Privacy Control honored and shown as processed, the UK DUAA 2025 exemption.
- SH1 mh3.4a8 to a10: cookies checked live, WCAG 2.2 AA on every screen, an uptime monitor and error tracking alerting a named owner.
- `step-template.md`: an Exit that says "before the step that needs it" names that step's label.

## 2.6.2

- SH3 legal and risk (`play/sh3/legal-risk.md`, business map node 23): the entity and its good standing read from the state registry, ownership, a contracts register with renewal and notice dates on the compliance calendar, what the company owns (trademarks, domains, IP assignments), open matters, and a five row risk register; SH3 mh1.3h, quarterly at mh4.1h. Licenses and insurance stay linked to mh1.3b. Filing, signing and demands are gated.
- Compliance (node 17): SH3 mh1.3g has `operator` add each jurisdiction's rows to the rule lists from the primary source, dated, and `compliance` pass them before P4, P5 or any SH2 send there. `terms-compliance.md` adds T8, state consumer privacy; `outbound-compliance.md` adds a rows by state table. Every business map node is now covered.

## 2.6.1

- SH3's GCCO steps are numbered in letter order again: mh2.1 Governance, mh2.2 Cadence (files renamed, every label swapped). The work still starts with Cadence; Governance comes in second at the OMI bar, with the day-one org chart as its baseline. The first MIC page is SH3 mh2.2b.

## 2.6.0

- Eight business map gaps closed, each a device file with its hooks, Output and Exit:
  - SH3 getting paid (node 9): the client's invoicing, collections cadence, retries against P4's late term, refunds, DSO; mapped at mh1.2f, monthly at mh3.1f.
  - SH3 unit economics (node 20): blended CAC (channel CAC links to the funnel sheet's F10), margin per customer, months stayed (1 / churn), lifetime value, payback and the ratio, read against the objective; mh1.2f, quarterly at mh4.1e.
  - SH3 SOP library (node 22): every recurring action ranked, one page SOPs tested by someone other than the owner; mh2.2h, re-tested at mh4.1f, taught at mh3.2d.
  - SH2 buyer renewals (node 13): the client's own buyers on a renewal calendar, asks at 60, 30 and 7 days and a win back, the notice and cancel path from P5 checked against T4, renewal rate and revenue kept; mh3.2g.
  - SH3 buyer support (node 12): one queue, response times, the top ten FAQ, escalation, cause tags; mh1.1g, monthly at mh3.4e.
  - SH3 delivery checklists (node 11): one per service, from the sales to ops handoff to done, with quality checks; mh2.2i.
  - SH3 vendors (node 24): terms, cost of goods, single points of failure, reorder points, a monthly margin read; mh1.2g and mh3.1g.
  - SH3 stack security (node 19): two-factor and account ownership per login, a password manager, backups with restore tests, the offboarding list SH3 mh3.2f uses; mh1.3f, quarterly at mh4.1g.
- Rule 43, the feedback loop (`play/uh/feedback-loop.md`): a feedback button on every signed-in screen sends a note and a blurred screenshot to the builder's CRM on the client's record, through a per-app key; the user sees Submitted, Viewed, In progress, Answered, Done, with replies posted on the builder's send. When the app has chat, the request opens a thread in a Feedback and bugs channel (seen by the sender, the builder and named roles), synced both ways. Designed at SH1 mh1.1e9a, tested live at mh3.4a7, read daily at SH4 mh2.1a2. Gated: the app's key and the CRM's chat write access.
- The SH3 gates table adds opening a new tool's account and publishing anything public.

## 2.5.0

- The comms loop (`play/uh/comms-loop.md`, rule 41): every call, meeting, email and share is captured (a route per channel or a named gap, with recording consent), ingested once into one inbox, parsed into notes, decisions, deliverables, promises, dates and contacts, then pushed when it's low risk or paused for a person's yes when it changes scope, price, a date, a deliverable or a promise, or goes outbound. Approved promises feed the SH2 mh2.4d handoff. Connecting a mailbox, recording integration or webhook is a gate.
- SH1 mh1.1m The starter CRM: for a client with no CRM of its own (or who asks), buy one, use a platform's own, or build it into their product's admin; records shaped by what they sell, a phase bar of five at most, consent fields, the comms loop, a verb sweep, the import and a small first version. It rides in mh1.2 and mh1.3 as its own build, never a second price.
- Rule 42, sign-in that respects the user: Sign in with Google plus an email and password account with a working reset (and Sign in with Apple on an iOS app that offers Google); a one-time email link or code is a fallback, never the only way in. Written at SH1 mh1.1e4a, swept at mh1.2c6, checked in the UH0.4 production checklist.

## 2.4.0

- SH4 Retain and expand is written: 16 steps in four mini harnesses. mh1 Handover (support terms at a builder STOP, the account map with access, five health signals and a month color rule, the cadence with daily intake), mh2 Support (daily support log, fixes through the lanes on the as-built canvas, monthly health read, check-in on the firm owner's send), mh3 Renew and expand (renewal 60 days out, expansion candidates from the client's own requests, proof and referral, the next build back to UH0.0 on the same CRM record), mh4 Learn (quarterly results, fail points, root cause, edits), and an SH4 scoreboard. SH4 alone needs a contract with a monthly tier and its support section.
- Money stays in one copy, SH1 mh1.3b: the term start and support inside a live term as [FIRM] defaults (mh1.3b2, mh1.3b6), and a next build inside the tier with no second price (mh1.3b7). The contract template adds § 4b Support and renewal and § 8b Amendment; a next build is an amendment, never a second contract.
- lanes.md adds Full ring as support (no price, no contract, counts for rule 28). SH2 mh3.2d and SH3 mh3.4 route the client's next build through SH4. `check-run.mjs` reads SH4 runs.
- Agents: `scout`, `operator` and `marketer` take their SH4 steps and the Skill tool; `marketer` is files only, before and after signing; `critic` checks `<run>/sh4/`.
- step-template.md: three lessons (name the new step in every agent, skill and device it uses; a draft diff stays in its own folder; outside-repo changes ride as exact text). The play's mh4 Exit asks for every audit command pasted as run.

## 2.3.2

- The design tool is the Claude design canvas for every board, screen and mock; Figma only where a client's files already live there; never Canva (`design-rules.md` § The tool, the `design` agent, SH2 ai-media).

## 2.3.1

- `check-run.mjs` judges only the steps a row logs: ids in parentheses (except "(with X)") or after a colon, "from", "feeds" or "at the" are mentions, not the step. A fail followed by a fix with no re-check still flags.

## 2.3.0

- New agents `goals`, `build`, `db` and `review`, so SH1 mh1.2 and mh3 to mh4 have their named writer and checker in any folder, not only the firm's own repo. Rule 38 gives the lookup order: the project's `.claude/agents`, then `~/.claude/agents`, then the plugin's; with none, the step stops.
- New skill `observe` for every mh4 retro, reading the run's Step log, git history and lessons.
- Rule 40: every step the `design` agent writes gets a visual check by a session that isn't the writer (`design:accessibility-review`, `design:design-critique`, and the repo's row check where it has one), because `critic` reads words, not screens.
- New `play/scripts/check-run.mjs`: checks a run's Step log against the step files (writer, every required skill, every checker, the last verdict, the visual check), each step judged by its latest row.
- The `work` skill on SH1 mh3 is scoped to firms with a work queue; plain "(unverified)" marks on plugin skills are gone (each is named plainly once a session lists it).

## 2.2.1

- The order (UH0.3) now matches each step's Entry: SH1's discovery add-ons (mh1.1e, f, i) run inside UH0 discovery, and UH0.7 Design waits on mh1.1i.
- UH0.6 Interview: a data count only another person or session can take is named with its owner and the step that counts it.
- SH1 mh1.1e People and access: every service role (agent, worker, feed) names its credential and scope, and a job off the platform never holds the service key. Every right the fine print offers names the mechanism that delivers it, and an employer's yes never stands in for a consent the strictest applicable law needs from each person. Three new Exit lines, including every processor named with the fields it receives.
- Lessons L-009 to L-012.

## 2.2.0

- New module, price and terms (`play/price/`): the client's own price for their own product, never the firm's. P1 competitors' public prices and the market band. P2 the model: project, custom build, subscription, retainer, usage, outcome or hybrid, with cost to deliver and value to the buyer. P3 three ways to buy (Entry, Standard, Premium), each with the trade it makes, add-on services, a capped Priority add-on and a custom quote route. P4 the terms: payment timing, commitment and cancelling, guarantee or refund, price changes, late payment. P5 the card and the contract.
- New template `templates/customer-terms.md`: the contract the client's buyers sign, with modules by model and terms, including a three day cancel module for in-home sales.
- New rule list `price/terms-compliance.md` for the compliance agent: ROSCA, the vacated click to cancel rule, California's automatic renewal law, the FTC Cooling-Off Rule, sales tax on subscriptions. The compliance agent checks it (item 9).
- The client picks the model, rungs, prices and terms at SH2 mh1.4, or SH1 mh2.4 for a go to market build without SH2. The firm's proposal (SH1 mh1.3, SH2 mh2.2) never shows those figures.
- UH0.0h2 gathers competitors' public prices on every run; SH2 mh1.0f adds a gap column to that table instead of a second list.
- New draft `business-map.md`: 24 systems a business runs, scored 0 to 3, the cycle (baseline, pick, build, re-score, learn) and how to read whether the agents are getting better.
- New `lessons.md` and a Lesson column in the Step log: a repeat miss reuses its id, so repeats can be counted.
- Step template: a file a step writes is in its Output and Exit; every device rule has an Exit line; a STOP decision edits that STOP's file and gates.md; a checker named in an Exit has that check in its agent file.

## 2.1.0

- Rule 38 locked: run a step as its file says, and prove it. Every STOP waits for the yes before the next step starts. Each step gets its named checker right after it, and the checker is never the writer. Every skill on the step's Skills line is called. One row per step in `run.md` § Step log.
- The step template adds the § Step log table, and an Entry may only name an output of a step that comes earlier in every mode.
- The critic agent checks rule 38 first on any Super Harness step, and fails a step with no log row, a wrong writer, a missing skill or a skipped STOP.
- Rule 39: design leads every change to a built app, and the design follows the app once it's live. A change starts as a new version of the as-built canvas, never a fresh canvas and never code first.
- New step SH1 mh3.4c As built: after a release goes live, the canvas is brought to what shipped and checked side by side against the live screens.
- SH1 mh2.1 gains the a0 path for a live app (copy the as-built version, draw only the change, mark it). A Pilot push now runs mh2.1a0, mh3.1 to mh3.4, then mh3.4c, instead of going straight to code.
- New exit checks on UH0.2 Objective (every owner spec in a Test, denominators written, several results labeled, two-scope nouns asked), UH0.3 Run mode (who delivers after mh4), UH0.4 Starting point (stage of the systems the mode touches, read-only production reads), and UH0.5 Intake (a headcount with its source, every gap row resolved or asked, sweeps hold UH0.6).
- UH0.6 Interview asks each add-on's fixed questions and fills every "not measured" line it now counts.
- UH0.7 Design can count zero boards; the boards are shown at the SH2 mh1.4 STOP when SH2 is in the mode, else with the proposal.
- SH1 mh1.3 Proposal: the term is one number of months, every running cost carries its evidence (URL, figure, date), and the size tier rates are [FIRM] marks you set.
- SH3 sizes read the headcount from UH0.5i and point to SH1 mh1.3b2 for the cutoffs, the price and the term.
- Smaller exits: the plan fits 550 words, the verb sweep gives every front door a hand-raise row, the Build Hub links only to published pages, the STOP packet quotes a price anchor in the client's words.
- The discovery skill's verdict report reads a "deductive" bucket (old "cut" still works) and resolves a relative output path from the JSON's folder.
- The kickoff template's step list adds SH1 mh3.4c As built.
