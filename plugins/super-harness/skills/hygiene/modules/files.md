# Module: files

File hygiene and formatting in the repos and docs that sessions keep writing to.
Scope: each repo in `~/dev`, plus `~/.claude/rules` and project memory.

## Checks

1. **Root clutter.** Files at a repo root or `.claude/` root that a session wrote and
   left: screenshots (`*.png`), handoffs (`*-handoff.md`), drafts, dev logs, `.out`
   files. Each goes to its home (`docs/`, `run/`, the scratchpad) or is deleted once its
   content is in a commit, PR or doc. Count them and the oldest date.
2. **Untracked leftovers.** `git status --porcelain --ignored` noise outside
   `node_modules`, `.next`: temp copies, `.!NNN!` Finder debris, stray dumps.
3. **House style** (`markdown-authoring` skill): no em or en dashes, one H1, headings
   in sentence case, no small-caps labels repeating the heading.
4. **Oversize docs.** A doc over 400 lines or a STATUS file whose WIP list is over 30
   rows: propose splitting or archiving the done part.
5. **Stale docs.** A doc that names a branch, PR, path or date that no longer matches
   the system (verify-before-asserting). Fix the doc in the same pass.
6. **PII.** Customer names, addresses or phones in commits, logs, fixtures, screenshots
   committed to the repo. Never print them in the report: give the path and line only.
7. **Permissions.** Real data under `~/dev/*-data/` at 700 for folders and 600 for files.

## Safe list

Dashes in docs the operator owns (read each sentence after), `.DS_Store`, empty files, Finder
debris, screenshots already attached to a merged PR. Moves and deletions of anything
else go on the decision list.

## Report

Per repo: clutter count and oldest, style fixes made, oversize and stale docs, PII hits
(paths only), for the operator's call.
