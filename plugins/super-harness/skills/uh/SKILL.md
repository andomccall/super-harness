---
name: uh
description: "Route and run the Super Harness (the ultra harness, UH), the play for building, selling, staffing and checking a business. Answers which step, who writes it, who checks it and what a label means, then runs one step at a time and logs it. Use whenever someone asks about the play, the UH or a harness step; says \"run the UH\", \"uhgo\", \"next step\", \"where are we in the run\", \"which agent runs X\"; names a step label (UH0.4, SH1 mh1.3); or brings a client situation the play covers (a new prospect, no entity or bank yet, a cookie banner or tracking pixel, a price or terms, a sales deck, design, a launch, a speed or security sweep, in-app feedback, meetings, a hire, a renewal)."
---

# Run the UH

The play is too big to read whole. Print the step's row (`node ${CLAUDE_PLUGIN_ROOT}/play/scripts/play-registry.mjs --row <label>`), then read one step file.

- Registry: `${CLAUDE_PLUGIN_ROOT}/play/step-registry.md` (one row per step: file, writer, checkers,
  skills, tools, templates, design, STOP, output).
- Rules: `${CLAUDE_PLUGIN_ROOT}/play/rules.md`. Gates: `${CLAUDE_PLUGIN_ROOT}/play/gates.md`.
- Where this skill and a step file differ, the step file wins.

## Reading a label (rule 30)

A label is an address: `SH3 mh2.2b` is SH3 (SH1 Build, SH2 Sales and marketing, SH3 Team and
scale, SH4 Assurance), mh2 (mini harness 2 of 4: Prelim, Pre, Dev or Post for SH1, its own
four phases for the others; SH2's are Sell, Market, Train, Learn),
step .2, sub-step b (a Do line in that step's file). UH0.0 to UH0.7
are the front door every new run starts with, in order (UH0.8 Resume stands in for what's met when
work that's live, in use or already agreed has no run file); P1 to P5 are price and terms; HH is the hygiene harness;
TU is the true-up. Look the
step up in the registry, then read its file for the sub-step's own line before saying what it is.

## uhgo: scan, then run only what's due

Scan this machine and the client's repo first, on any machine:
`node ${CLAUDE_PLUGIN_ROOT}/play/scripts/uh-scan.mjs <client repo>`. Then follow
`${CLAUDE_PLUGIN_ROOT}/skills/uh/references/uhgo.md`: fix what it can, then run every step that's due. STOPs and gates still hold.

## 1. Find the step

- A run exists: open its `run.md`. The next step is the one it names (each step writes it, as
  UH0.4g does); if none is named, it's the next step in [UH0.3](../../play/uh/uh0.3-run-mode.md)'s order for the run's mode
  after the last § Step log row whose verdict is pass (UH0.3's file gives the order, never the whole registry; once the
  label is known, `play-registry.mjs --row <label>` prints its row). A failed row's step runs again first. A step taken out in 2.35.0 (§ Old labels in that harness's README) is never next: go to the step that follows it in [UH0.3](../../play/uh/uh0.3-run-mode.md)'s order. A run with no `run.md` starts at
  UH0.0 for a new client, or at UH0.8 Resume for work that's live, in use or already agreed (`uh-scan.mjs` says which, or
  asks).
- Running a mini harness runs every step and sub-step under it, in order; a label is never a
  menu to skip from (rule 30). A run runs only the super harnesses its mode names (UH0.3).
- Someone names a label: that's the step. A sub-step (SH1 mh1.3b3, UH0.4h) runs from its parent
  file (mh1.3, UH0.4).
- Every new run starts at UH0.0 (the profile), then UH0.1 (the CRM record), UH0.2 (the objective).
- Someone names a situation, not a label: find its row with
  `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/play-registry.mjs --row <words>` (never read the whole registry, rule 52)
  and match the Name, Runs in and Output columns, then the step files' Runs in lines, and name the step with its label before acting.
  Examples: "what did we miss" or "what's outstanding" is the true-up (TU, the `trueup` skill); "audit this project" or "where are we against the play" is the read-only audit (the `audit` skill); no entity, bank or Stripe yet is business setup (UH0.4h); a cookie banner is the
  cookie consent template at SH1 mh1.1e and its live check at SH1 mh3.4a8; a price is P1 to P5.
- Always say the step back in its full address (rule 30): "SH2 mh2.3 Launch", never "the launch step".

## 2. Load only what the row names

From the step's registry row (`play-registry.mjs --row <label>` prints it):
1. Read the step file.
2. Name the writer agent and every checker agent in the row, all of them. The writer is never
   the checker. Read the project's `.claude/super-harness.json` if it's there: a role under
   `agents` is written by the agent it names, never the play's (rule 51). Any other writer resolves to
   the project's `.claude/agents/<name>.md`, then `~/.claude/agents/`, then `super-harness:<name>`.
   A checker is always `super-harness:<name>`. No such agent: stop and say so, never an improvised writer.
   Spawn each on the model its file names; a `build` task touching sign-in, payments or money, access
   policies or a data migration gets `model: "opus"` on the Agent call (rule 52a).
3. Call each skill on its Skills line with the Skill tool; a skill marked "(when ...)" only when
   that holds.
4. Open each template it names, and the design rules when the Design cell isn't "none"
   (rule 39 design first, rule 40 the visual check).
5. Check each tool it needs is connected before starting. A missing connector is a block:
   note it, and keep going on whatever doesn't need it.
6. Read the Input files. One that doesn't exist yet means the step that writes it hasn't run:
   stop and say which step that is.

## 3. Run it (rule 38)

- You are the lead: you route, spawn and log. Reading a step file is not running it. The harness lock
  (rule 51) refuses your own file writes; spawn the named writer, never work around a refusal.
- The named writer agent writes the Output, line by line through the Do section. A session
  writes only where the step's Agent line names one, or, once the person types `/harness-off`, under the rule 38 flex (a Pilot push, or
  your own run with no outside client) or in open mode (rule 51), and its row says so. A session that writes a step writes the Exit check block too.
- A swapped agent hasn't read the play. Give it the step file's path, the Input files and the Output path, and ask for
  the "Exit check:" block at the end. Log its Writer cell as `` `her-agent` as `design` ``. The first time a run uses it, add a dated
  § Decisions row, Decided: `` Swap: `her-agent` as `design` `` (topic `this build`, from `settings`).
- In open mode, your own business only, any agent may write a step. Put `Lock: open from YYYY-MM-DD` in `run.md` above § Step log before the first write,
  and end each such row's Writer cell with `(open)`. STOPs, gates, skills and checkers don't change.
- The named checkers get the writer's Exit check block and check every Exit line. Ask each for a reason with any fail: work, logging, or handoff from the agent whose output didn't fit, written exactly as `play/step-template.md` § The run folder gives it (rule 38f). A fail goes back to the writer, then a
  re-check. A fix with no re-check is not a pass. Where `design` writes, a session that isn't the writer
  runs the visual check and measures again itself (rule 40).
- At a STOP, write the STOP packet and the recap (`recap` skill) and hand it to the person who
  decides. Nothing past a STOP runs until they say yes; only a logged override
  line skips one (rule 35). Once the person's answers are logged in `run.md`, end that message: type `/clear`,
  then the command on `run.md`'s `Command:` line (`/uh` when none is logged), and the run picks up from `run.md` in a fresh chat (rule 52c).
  The lead writes that line when the person types a harness command: `Command: <the command, with its stop point, e.g. /sh1 mh1-mh4>`,
  and, when an `Ngo` was typed, `Go: <Ngo> (YYYY-MM-DD)`, naming the STOP when it was a yes at one
  (`Go: 4go (2027-01-04, at SH1 mh2.4 STOP)`). One `Command:` line and at most one `Go:` line, each replaced, never appended.
  Writing a new `Command:` line removes any `Go:` line, unless the person typed an `Ngo` with that same command; the `Go:` line
  always goes below the `Command:` line.
- What you tell the person is what was done (with its stage) and the questions, in one batch. Every message
  leads with one table: Item, Status (done, in progress or blocked, with N/4 where one applies), Waits on (who,
  or none). A done row shows once, in the message where it finished, then drops off; only open work carries
  forward. The numbered questions follow the table and stay last (rule 48); an answered one drops off too, and an `LO` waits for
  the epic's next batch (questions.md). A row that waits on the person (a sign-in, a click, a terminal step) shows
  in at most two messages, then moves to the `STATUS.md` WIP list and the table carries one line, "WIP list: N
  items, no changes", until one changes. At
  most one line before the table. No play by play, nothing the table or an earlier message already said. A sign-in or a step in their terminal is a WIP note, named
  once; then work around it and check for yourself before naming it again (rule 52d, 52e).
- A checker with no verdict, or `fail: incomplete`, is a fail: spawn it again on what it didn't check (rule 52b).
- At a gate (money, a production migration, a send, a filing, a key, a live integration,
  anything public), write the exact command or diff and stop. The agent never enters a
  credential, an account number or an ID.

## 4. Log it

Add a row to `run.md` § Step log: date, Start and End (local clock time; Start when the writer
is spawned, End when the last checker passes), step, writer, skills, checker with verdict, lesson
id from `play/lessons.md` (a repeat reuses its id; a fail for work or a handoff always has one, and so does a pass that changed a template; else none), output. Each verdict carries its round and each fail its reason (rule 38f). A STOP's row runs from the packet reaching the person to
their yes; a wait for an answer mid-step gets its own row, its Step starting "waiting:" (rule 38e).
Then run `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/check-run.mjs <run folder>/run.md`. Ship the step only on "ok" (an open run reads "ok, open run"). The `time:` line under it is the run so far: wall clock, agent
busy time and waits on a person (`--json` for analytics). Write the next step into `run.md`.
Work for an outside client, and the step is one that moves the CRM phase (`play/uh/uh0.1-crm.md` § The phase bar):
move it now with `crm-setup`, and add its dated line to `run.md`.

## When the play itself changes

A lesson that changes a step file goes to that file as a diff, then rebuild the registry and
lint the play with `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/play-registry.mjs`. Never edit
`step-registry.md` by hand. On a node (not the hub), write it with `sh-propose` instead.

## Where it runs
Labels look like UH0.4, SH1 mh1.3, SH2 mh2.2, SH3 mh2.2b and P4; it runs under rule 38.
