---
name: audit
description: "Audit a project against the play, read only: where each build really sits, every step it has, half has or lacks, with the evidence, and the gaps that bite soonest on client work. The plugin's version of the Book's Audit button. Use for \"/audit\", \"audit this project\", \"where are we against the play\" or \"what are we missing\" about the build process. Not the true-up (`/trueup`, asks against the live app) or hygiene (`/hygiene`, the machine)."
---

# Audit: where this project stands against the play

Read only. Change nothing: no file edits, no branches, no commits, no settings, no accounts, no
installs. It turns no harness lock on and starts no run. The person decides what to apply.

## Do
1. Run `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/uh-scan.mjs` in the project folder (add `--firm <repo>`
   for a client run kept in the firm's `docs/clients/`). It names the run, its current step and what's owed.
   A live product with no code repo is resumed at UH0.8, not "nothing found".
2. Find every build in the project: each `run.md` (run/, or `docs/clients/<slug>/`). Run
   `node ${CLAUDE_PLUGIN_ROOT}/play/scripts/check-run.mjs <run.md>` on each and keep its output.
3. For each build, mark every step of each harness in its mode HAVE, PARTIAL or MISSING, with the
   evidence: a file, a link, a commit, or "none found". Find a step's row with
   `play-registry.mjs --row <label>`, never by reading the whole registry.
4. Check the same way: `objective.md` and whether the work still serves it, the one page plan, the verb
   sweep (any feature missing a verb), `intake.md`, the replacement inventory, the speed budget and the
   last speed test, people and access, the open questions list, the Build Hub (current, at the step
   `run.md` names), the three docs per app, and the company mod's 14 items
   (`${CLAUDE_PLUGIN_ROOT}/play/templates/company-mod.md`).
5. For each gap, name the fail point: what breaks, when it bites on client work (the first demo, the
   first data import, the first paid bill, the first security question, handover), and the one fix.
6. Rank the top 5 gaps by how soon they bite.

## Output
A report in the chat only, no file: one table first (build, the step it really sits at, what it owes),
then the top 5 gaps with their fixes, then the full step list. End with the command that would fix the
top gap (`/uh`, `/sh1 <step>`, `/trueup`), for the person to type.
