---
name: uh
description: Run the Super Harness (the ultra harness, UH) one step at a time. Reads the run's run.md for the next step, looks it up in the play's step registry, loads only that step file with its writer, checkers, skills, templates and tools, runs it under rule 38, logs it, and checks the log. Use whenever someone says "run the UH", "run the harness", "next step", "where are we in the run", "what step is this", "which agent runs X", or names a step label (UH0.4, SH1 mh1.3, SH2 mh2.1, SH3 mh2.2b) or a situation the play covers (no entity yet, a new client, a cookie banner, a price, a contract, a launch, a hire).
---

# Run the UH

The play is too big to read whole. Read the registry, then one step file.

- Registry: `${CLAUDE_PLUGIN_ROOT}/play/step-registry.md` (one row per step: file, writer, checkers,
  skills, tools, templates, design, STOP, output).
- Rules: `${CLAUDE_PLUGIN_ROOT}/play/rules.md`. Gates: `${CLAUDE_PLUGIN_ROOT}/play/gates.md`.
- Where this skill and a step file differ, the step file wins.

## 1. Find the step

- A run exists: open its `run.md`. The next step is the one it names (each step writes it, as
  UH0.4g does); if none is named, it's the registry row after the last § Step log row whose
  verdict is pass. A failed row's step runs again first. A run with no `run.md` starts at UH0.0.
- Someone names a label: that's the step. A sub-step (SH1 mh1.3b4, UH0.4h) runs from its parent
  file (mh1.3, UH0.4).
- Someone names a situation, not a label: search the registry's Name, Runs in and Output
  columns, then the step files' Runs in lines, and name the step with its label before acting.
  Examples: no entity, bank or Stripe yet is business setup (UH0.4h); a cookie banner is the
  cookie consent template at SH1 mh1.1e and its live check at SH1 mh3.4a8; a price is P1 to P5.
- Always say the step back in its full address (rule 30): "SH2 mh2.1 Pitch", never "the pitch step".

## 2. Load only what the row names

From the step's registry row:
1. Read the step file.
2. Name the writer agent and the checker agents. The writer is never the checker.
3. Load each skill on its Skills line; a skill marked "(when ...)" only when that holds.
4. Open each template it names, and the design rules when the Design cell isn't "none"
   (rule 39 design first, rule 40 the visual check).
5. Check each tool it needs is connected before starting. A missing connector is a block:
   note it, and keep going on whatever doesn't need it.
6. Read the Input files. One that doesn't exist yet means the step that writes it hasn't run:
   stop and say which step that is.

## 3. Run it (rule 38)

- The named writer agent writes the Output, line by line through the Do section. The main
  session writes only where the step's Agent line says the main session.
- The named checkers check it against every Exit line. A fail goes back to the writer, then a
  re-check. A fix with no re-check is not a pass.
- At a STOP, write the STOP packet and the recap (`recap` skill) and hand it to the person who
  decides. Nothing past a STOP runs until they say yes.
- At a gate (money, a production migration, a send, a filing, a key, a live integration,
  anything public), write the exact command or diff and stop. The agent never enters a
  credential, an account number or an ID.

## 4. Log it

Add a row to `run.md` § Step log: date, step, writer, skills, checker with verdict, lesson id
(when the checker left one), output. Then:

```bash
node ${CLAUDE_PLUGIN_ROOT}/play/scripts/check-run.mjs <run folder>/run.md
```

Ship the step only on "ok". Write the next step into `run.md`.

## When the play itself changes

A lesson that changes a step file goes to that file as a diff, then:

```bash
node ${CLAUDE_PLUGIN_ROOT}/play/scripts/play-registry.mjs
```

It rebuilds the registry and lints the play. Never edit `step-registry.md` by hand.
