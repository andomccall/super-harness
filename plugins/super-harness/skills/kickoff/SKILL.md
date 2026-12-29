---
name: kickoff
description: "Kick off a Super Harness project in a folder: writes CLAUDE.md and AGENTS.md with the agents, skills, step order, STOPs and gates, then stops at a plan before building. Use for \"/kickoff\", \"kick off a project\", \"new project\", \"start a new build\", \"set up the harness here\", or an empty folder for a new client or concept."
---

# Kickoff

A new folder has the plugin's agents and skills but no main file telling a session how the
play runs here. Kickoff writes it. The play's index: `${CLAUDE_PLUGIN_ROOT}/play/README.md`.

## 0. Look before stamping
If `CLAUDE.md` or `AGENTS.md` already exists, don't overwrite it: show what's there and offer
to append the Super Harness section. A new client run starts at UH0.0 (profile) and UH0.1 (CRM), work that's live, in use or already agreed, with no run file, at
UH0.8 Resume;
kickoff can run before either.

## 1. Ask (don't guess), one short batch
- **Project name** and **slug** (lowercase, hyphens).
- **Firm name** (who runs the play).
- **Who it's for** (your own business, or someone else's: name it) and **whose yes counts**. No default: ask until
  answered. Your own business is written `own business`, in those words: the harness lock reads that line (rule 51). UH0.1 reads the answer from `AGENTS.md` and never asks again.
- **Outcome:** one sentence of what "it worked" looks like (UH0.2 sharpens it later).
- **Brand:** the client's identity if it has one; with none, black on white.
- **CRM:** `crm.md` in the run folder (default) or the name of their own CRM.
- **Your own agents:** any agent of theirs that should take a play role (scout, design, marketer, operator, goals, build,
  db, observer, sweep) or only help write. Default: none, the play's own.

## 2. Write the main files
1. Copy `assets/AGENTS.template.md` to `AGENTS.md` and fill every `{{BRACKET}}` from step 1,
   with today's date. Replace every `<plugin>` with the plugin's folder,
   `${CLAUDE_PLUGIN_ROOT}`, so a session reading the file can open the step files.
2. Write `CLAUDE.md` as exactly:
   ```
   @AGENTS.md
   ```
3. Make the run folder: where the play's glossary puts it (your own business: `run/`; someone else's: `docs/clients/<slug>/`) with `run.md` (company, phase blank, mode
   blank, § Open questions and § Decisions with the headers in
   `${CLAUDE_PLUGIN_ROOT}/play/questions.md` § Tables) and an empty `crm.md` holding the CRM header row from the
   crm-setup skill, unless they named their own CRM.
4. Write `STATUS.md`: one line naming the current step ("UH0.0, next UH0.1") and an empty
   "Open items" table (item, who, unblocks, date added).
5. If they named their own agents, build the file for them and hand it over as one line to paste, so nobody saves
   a hidden file by hand. Only the names and roles they gave, never a `mode` key and never an agent they didn't name.
   If `.claude/super-harness.json` already exists, show it and stop: they edit it themselves. Otherwise, for example:
   `! mkdir -p .claude && [ ! -e .claude/super-harness.json ] && printf '%s\n' '{ "agents": { "design": "ui-designer" } }' > .claude/super-harness.json`
   Say: paste it into the prompt and press Enter (the leading `!` runs it as you, in this folder; in a terminal,
   drop the `!`), then type `/harness-status` to check it took. Don't write it: only the person edits that file (rule 51). With none named, say
   in one line that they can swap one in later the same way (README, Use your own agent).
6. Say in one line, once: long runs cost fewer tokens when the chat compacts early, so set
   `"autoCompactWindow": "150k"` in your own `~/.claude/settings.json` (rule 52c). It's their file: don't edit it.

No em or en dashes in anything written.

## 3. Stop at the plan
Don't build. Show the main file, any agent swap from step 2.5, the compaction tip from step 2.6, name the next step (UH0.0 Profile), and wait for the person.
Anything on the gates list waits on their yes.

## Where it runs
The step order it writes runs from UH0.0 to SH1 mh4, with the run folder layout.
