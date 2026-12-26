---
name: uh
description: Route and run the Super Harness (the ultra harness, UH), the play for winning, building, running and keeping a client. Answers "which step", "where does the play start", "who writes it", "who checks it", "what does this label mean" from the play's step registry, then runs one step at a time under rule 38 and logs it. Use whenever someone asks about the play, the Super Harness, the UH or a harness step; says "run the UH", "uhgo", "next step", "where are we in the run", "which agent runs X"; names a step label (UH0.4, SH1 mh1.3, SH2 d1, SH3 mh2.2b, P4); or brings a client situation the play covers (a new prospect, no entity or bank yet, a cookie banner or tracking pixel, a price or terms, a pitch or proposal, a contract, design, a launch, a speed or security sweep, in-app feedback, meetings, a hire, a renewal).
---

# Run the UH

The play is too big to read whole. Read the registry, then one step file.

- Registry: `${CLAUDE_PLUGIN_ROOT}/play/step-registry.md` (one row per step: file, writer, checkers,
  skills, tools, templates, design, STOP, output).
- Rules: `${CLAUDE_PLUGIN_ROOT}/play/rules.md`. Gates: `${CLAUDE_PLUGIN_ROOT}/play/gates.md`.
- Where this skill and a step file differ, the step file wins.

## Reading a label (rule 30)

A label is an address: `SH3 mh2.2b` is SH3 (SH1 Build, SH2 Sales and marketing, SH3 Team and
scale, SH4 Assurance), mh2 (mini harness 2 of 4: Prelim, Pre, Dev or Post for SH1, its own
four phases for the others; SH2's are Sell, Market, Train, Learn, and its deal is `SH2 d1` to
`d4`), step .2, sub-step b (a Do line in that step's file). UH0.0 to UH0.7
are the front door every new run starts with, in order (UH0.8 Resume stands in for what's met when
a signed client has no run file); P1 to P5 are price and terms; HH is the hygiene harness;
TU is the true-up. Look the
step up in the registry, then read its file for the sub-step's own line before saying what it is.

## uhgo: scan, then run only what's due

Scan this machine and the client's repo first, on any machine:
`node ${CLAUDE_PLUGIN_ROOT}/play/scripts/uh-scan.mjs <client repo>`.

Fix each FAIL row it can: install or update the plugin, move a stale copy to `~/.claude/spares/`
(never delete it), pull. Name the rest as blocks (a login, the owner's identity); never change
the git identity to clear a row. Then run the step its `next:` line names (on "ask", ask the
person every question that step owes in one numbered list, deciding question first, its dependents under it, rule 48) and go on through every owed and due step, one at a time under rule 38,
a fresh session per mini harness, or this one if you can't start another (rule 49). STOPs and gates still hold. A step UH0.8 marked met or past isn't rerun (rule 30).

## 1. Find the step

- A run exists: open its `run.md`. The next step is the one it names (each step writes it, as
  UH0.4g does); if none is named, it's the registry row after the last § Step log row whose
  verdict is pass. A failed row's step runs again first. A run with no `run.md` starts at
  UH0.0 for a new client, or at UH0.8 Resume for a signed client (`uh-scan.mjs` says which, or
  asks).
- Running a mini harness runs every step and sub-step under it, in order; a label is never a
  menu to skip from (rule 30). A run runs only the super harnesses its mode names (UH0.3).
- Someone names a label: that's the step. A sub-step (SH1 mh1.3b4, UH0.4h) runs from its parent
  file (mh1.3, UH0.4).
- Every new run starts at UH0.0 (the profile), then UH0.1 (the CRM record), UH0.2 (the objective).
- Someone names a situation, not a label: read the registry (Read the whole file; it's small)
  and match the Name, Runs in and Output columns, then the step files' Runs in lines, and name the step with its label before acting.
  Examples: "what did we miss" or "what's outstanding" is the true-up (TU, the `trueup` skill); no entity, bank or Stripe yet is business setup (UH0.4h); a cookie banner is the
  cookie consent template at SH1 mh1.1e and its live check at SH1 mh3.4a8; a price is P1 to P5.
- Always say the step back in its full address (rule 30): "SH2 d1 Pitch", never "the pitch step".

## 2. Load only what the row names

From the step's registry row:
1. Read the step file.
2. Name the writer agent and every checker agent in the row, all of them. The writer is never
   the checker. An agent resolves to the project's `.claude/agents/<name>.md`, then
   `~/.claude/agents/`, then `super-harness:<name>`; with none of the three, stop and say so,
   never an improvised writer.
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
  the firm's own run with no client and no build price), and its row says so. A session that writes a step writes the Exit check block too.
- The named checkers get the writer's Exit check block and check every Exit line. Ask each for a reason with any fail: work, logging, or handoff from the agent whose output didn't fit, written exactly as `play/step-template.md` § The run folder gives it (rule 38f). A fail goes back to the writer, then a
  re-check. A fix with no re-check is not a pass. Where `design` writes, a session that isn't the writer
  runs the visual check and measures again itself (rule 40).
- At a STOP, write the STOP packet and the recap (`recap` skill) and hand it to the person who
  decides. Nothing past a STOP runs until they say yes; only a logged override
  line skips one (rule 35).
- At a gate (money, a production migration, a send, a filing, a key, a live integration,
  anything public), write the exact command or diff and stop. The agent never enters a
  credential, an account number or an ID.

## 4. Log it

Add a row to `run.md` § Step log: date, Start and End (local clock time; Start when the writer
is spawned, End when the last checker passes), step, writer, skills, checker with verdict, lesson
id from `play/lessons.md` (a repeat reuses its id; a fail for work or a handoff always has one, and so does a pass that changed a template; else none), output. Each verdict carries its round and each fail its reason (rule 38f). A STOP's row runs from the packet reaching the person to
their yes; a wait for an answer mid-step gets its own row, its Step starting "waiting:" (rule 38e).
Then run `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/check-run.mjs <run folder>/run.md`. Ship the step only on "ok". The `time:` line under it is the run so far: wall clock, agent
busy time and waits on a person (`--json` for analytics). Write the next step into `run.md`.

## When the play itself changes

A lesson that changes a step file goes to that file as a diff, then rebuild the registry and
lint the play with `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/play-registry.mjs`. Never edit
`step-registry.md` by hand. On a node (not the hub), write it with `sh-propose` instead.
