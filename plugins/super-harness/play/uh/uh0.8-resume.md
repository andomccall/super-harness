# UH0.8 Resume

Serves: both lines in `objective.md`. Puts work that's live, in use or already agreed, with no run file, back on the play from
evidence, so the run's time goes to the steps that move a line, not to redoing intake the client
already gave.
Runs in: every mode, once per client, in place of the steps the table below marks met or past,
when `uh-scan.mjs` finds no `run.md` for the client (in its repo or the firm's
`docs/clients/<slug>/`) and something is live, in use or already agreed. Entry: `uh-scan.mjs` run on this
machine, no FAIL row in its play and repo sections.
Agent: writer `scout` · checker `critic`
Skills: `uh`
STOP: none (each owed STOP runs as its own step, UH0.2 most often first)

## Input
- the `uh-scan.mjs` output, pasted whole (`scripts/uh-scan.mjs` in the firm's repo,
  `play/scripts/uh-scan.mjs` in the plugin)
- whatever was agreed (a message, an order, a scope, a contract when there is one), and the client's repo at origin/main: status and plan docs, call notes,
  git log, merged PRs, the live URL
- the company mod (`docs/sh/<slug>.md` in the firm's repo, or the copy the builder sent)
- the firm's portfolio line for the client, as a hint only: stale until the repo confirms it

## What counts

A closed list. A step not named here is met only by its own Output file at a commit.

| Step | Met by | Past (not owed) when | Otherwise |
|---|---|---|---|
| UH0.0 The profile | `profile.md` | something is live, in use or already agreed | owed |
| UH0.1 Who it's for | `business.md` (UH0.8a2 writes it); an outside client: the record's URL in the firm's CRM too | never | the CRM record owed, on the builder's machine |
| UH0.2 The objective | the client's own dated words agreeing that objective | never | owed (a STOP) |
| UH0.3 The run mode | the client's own dated words naming the work | never | provisional from what's live or what the owner says, until UH0.2 is met |
| UH0.4 to UH0.6 | `starting-point.md`, `intake.md`, `interview.md` | never | owed (UH0.4 reads the live systems fresh) |
| UH0.7 Design | the client's own words picking the look | never (moot on a live app: UH0.8f) | owed |
| SH1 mh1.3 STOP | the client's own dated yes to that scope, in any form | SH1 mh3.4 is met | owed |
| SH1 mh1.1 to mh2.3, except the mh1.3 STOP | each step's own file | SH1 mh3.4 is met; the three docs for what's live stay owed, at SH1 mh2.1 on the as-built version ([rule 39](../rules.md)) | owed |
| SH1 mh1.4 Build Hub and decks | the Build Hub's link | SH1 mh3.4 is met | owed, beside mh3 |
| SH3 mh1.0c1 data handling | the owner's own dated yes to it | never | owed, before any new export is asked for |
| SH1 mh3.1 to mh3.4 | a merged PR (none: UH0.8c) and the live URL answering | never | owed |
| any other STOP | the decider's own words answering that STOP's question | never | owed, or moot (UH0.8f) |

## Do
- UH0.8a Make the run folder where the glossary puts it, with `run.md` in the shape of
  [step-template.md](../step-template.md) § The run folder and the company mod as `mod.md`.
- UH0.8a2 Write `business.md` in the run folder by [business terms](business-terms.md) BT2, from what's live: who the work is for,
  whose yes counts, and each agreement, price and payment already in force with its source. One that isn't found reads `needed`.
- UH0.8a3 Once `scout` hands back, the main session makes the starter Build Hub ([build-hub.md](../sh1/build-hub.md) hub0) and links it in `run.md`, so a resumed run shows where it is from its first step too.
- UH0.8b Name the mode first, from what's live and what the owner says the work covers, and write `run.md`
  § Mode as UH0.3c asks; mark it provisional while UH0.2 is owed.
- UH0.8c Write `resume.md` § Steps: one row per step of each harness in the mode, from UH0.0 to the
  furthest step the evidence reaches, in [registry](../step-registry.md) order: label, met, past
  or owed by the table above, the evidence's source and date, and for a past row the table line.
  When software is live, SH1 mh3.3 and SH1 mh3.4 always get their rows, one each, whatever the mode.
  With no PR, the deployed commit on main stands in for the merged PR.
- UH0.8d Paste each met row's evidence into `resume.md` § Evidence under its label: the quoted
  words, a `git show <sha>:<path>` excerpt, the `gh pr view <n> --json title,mergedAt,author`
  output, the `curl -sI <url>` status line. The checker reads these, not the source.
- UH0.8e Mark a STOP met only on the decider's own words answering that STOP's question (their
  message, a transcript line credited to them, their name on that document). A yes meets
  only the STOP it answered; a builder's summary of a call meets none. Never write an override
  line ([rule 35](../rules.md)).
- UH0.8f Write a client STOP the build has made moot (a look pick or a freeze on an app already
  live) to `run.md` § Open questions as an `open` row ([questions.md](../questions.md) § Tables) with a
  default, batched to the firm owner, who decides whether to override it ([overrides.md](overrides.md)). It stays owed until they do.
- UH0.8g Copy the objective into `objective.md` only when UH0.2's row is met.
- UH0.8h Write `resume.md` § Due: each recurring step its own Runs in line makes due today, with
  its last date and that line. Where its Entry isn't met, write its Entry step as owed instead
  (the monthly true-up with no merged PR: the merge comes first). SH4's rows: the check-in, the true-up
  and the quarter pass ([its README](../sh4/README.md) § When each runs). SH1 mh4.1 and mh4.2 are owed once SH1
  mh3.4 is met and no sweep is on file; mh4.2 is owed again when its last one is from before 2.31.0.
  - Live software with SH1 not in the mode owes SH1 mh4.1, SH1 mh4.2 and then the true-up now. SH1
    mh4.3 and mh4.4 aren't owed: no build ran here to look back on.
  - A file only a build writes (`live-vs-design.md`, `design.md`, `people-access.md`) doesn't hold
    those sweeps back. A line that compares against one reads "doesn't apply, no such file", the
    speed budget is [the play's](../design-rules.md), and the role by route matrix read from the live
    app goes to the owner to confirm.
- UH0.8i Write each harness's current step in `run.md` § Mode: its first owed step. A due step
  whose Entry is met runs beside the owed UH0 steps, not behind them. A step marked met or past
  isn't rerun ([rule 30](../rules.md)).
- UH0.8j Log one Step log row whose Step cell reads `UH0.8 Resume (met steps in resume.md)`; met
  and past steps get no rows of their own.
- UH0.8k Commit the run folder where UH0.8a made it: in the client's repo as the client's git
  author, through a PR; with no client repo, in the firm's `docs/clients/<slug>/` as the builder.

## Output
- `run.md`: § Mode with each harness's current step, § Open questions, § Step log
- `resume.md`: § Steps, § Evidence, § Due
- `business.md` (UH0.8a2)
- `mod.md`, and `objective.md` only when UH0.2's row is met

## Exit
- every met row has its evidence pasted in § Evidence, and the evidence supports it
- every past row names the table line that makes it past
- no STOP met on a yes to another question or on a builder's summary; no override line written
- every moot client STOP is an `open` row in § Open questions with a default
- `objective.md` exists only when UH0.2 is met; otherwise UH0.2 is a current step
- every harness in the mode has its current step, with its prefix
- live software has an SH1 mh3.3 and an SH1 mh3.4 row in § Steps, whatever the mode
- § Due names each step's last date, the Runs in line it's due under, and its Entry met or owed
- `business.md` names who the work is for and whose yes counts, from what's live
- the starter Build Hub exists and `run.md` links it
- `mod.md` is the company mod as the firm last wrote it, with that date, or "none yet: UH0.1g owes it"
- the run folder is committed where UH0.8k puts it, as that repo's owner
- `check-run.mjs` on `run.md` prints ok
