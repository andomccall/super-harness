# Module: memory

Memory is keyed to the folder a session starts in, so it drifts per project. Scope:
every `~/.claude/projects/*/memory/` on this machine.

## Checks (each one a count in the report)

1. **Index drift.** Every file has one line in `MEMORY.md`, every line points at a file
   that exists. List orphans both ways.
2. **Frontmatter.** `name`, `description`, `metadata.type` (user, feedback, project,
   reference) present and the name matches the filename slug.
3. **Duplicates.** Two files on one fact (same subject in the name or description, or
   over 60% shared lines). Merge into the older file, keep both facts' dates.
4. **Stale facts.** A memory naming a file, path, flag, branch, URL or count: check it
   against the system now. Gone or changed: fix the memory or delete it.
5. **Dates.** Relative dates ("yesterday", "next week") converted to absolute.
6. **Misfiled.** A fact that must hold in every project belongs in `~/.claude/rules/`,
   not one project's memory. A fact the repo already records (code shape, git history,
   CLAUDE.md) shouldn't be in memory at all. Feedback memories without a **Why:** line.
7. **Contradictions.** Two memories, or a memory and a rule, that disagree. The newer
   dated one usually wins; the call is the operator's when both are their words.
8. **Size.** A memory over 40 lines is probably a doc: move it to the repo and leave a
   one-line pointer.
9. **Connector content.** Text copied from an email, Slack or a connector result lives
   in the answer, not in memory: keep only a pointer (URL, ticket id).

## Safe list

Index lines for files that exist, frontmatter fixes, absolute dates. Deletions, merges
and moves to rules go on the decision list with the exact before and after.

## Report

Per project: files, index orphans, duplicates, stale, misfiled, fixed now, for the operator's call.
