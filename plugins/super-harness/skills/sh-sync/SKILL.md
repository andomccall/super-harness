---
name: sh-sync
description: >-
  On the hub (the operator's own machine, the only one that pushes to the play's repo),
  collect the change proposals every node filed with `sh-propose`, apply them on one branch,
  have `critic` check them, open the PR for the play mh4 STOP, and after the yes update the
  plugin on every node. Use when
  someone says "/sh-sync", "sync the nodes", "pull the proposals", "update the playbook from
  the minis".
---

# Sync the nodes into the play (hub side)

Only the hub runs this: it holds the repo owner's GitHub identity. Nodes pull the public
repo without credentials and never push.

## 1. Find the nodes

The SSH alias column of the operator's machine map (`~/.claude/rules/machines.local.md`),
skipping "none"; or `SH_NODES` (space separated) when set. The hub's own `~/.sh-inbox/`
counts too. A node that doesn't answer in 10 seconds is a block: note it, go on.

## 2. Collect

For each node: `ssh <node> 'ls ~/.sh-inbox/*.md 2>/dev/null'`, then `scp` each new file to
`~/.sh-inbox/from/<node>/` here. Skip any `<node>/<file>` already in the hub's
`~/.sh-inbox/applied.log` (applied before, its move to `done/` failed): just retry the move.
None anywhere: say so and stop.

## 3. Apply on one branch

In the play's repo (`git fetch`, branch `sh-sync-YYYY-MM-DD` from `origin/main`), for each
proposal, oldest first: `git apply` a diff (paths under `plugins/super-harness/`), or write a
text change by hand exactly as asked. One that won't apply, or contradicts another proposal
or a rule: set it aside with the reason; never force it.

## 4. Check

- `node plugins/super-harness/play/scripts/play-registry.mjs` when the play changed: "ok".
- `python3 plugins/super-harness/skills/hygiene/scripts/kit_scan.py plugins/super-harness`:
  no new skill or agent over 100 lines, no dead path.
- Spawn `critic` on the diff and the proposals: a fail goes back to step 3 for that proposal,
  twice at most; a third fail sets it aside with the critic's reason.

## 5. Ship

CHANGELOG entry (one line per proposal, with its node), patch version bump in
`plugin.json`, commit, push and open the PR as the repo owner. The diff rides in the play's
mh4 STOP packet (`play/uh/play-mh4.md`): merge only on the builder's yes to it, named in the
PR. A headless run stops at the open PR. After the merge, append `<node>/<file>` per applied
proposal to `~/.sh-inbox/applied.log`.

## 6. Close the loop on each node

- Applied: `ssh <node> 'mkdir -p ~/.sh-inbox/done && mv ~/.sh-inbox/<file> ~/.sh-inbox/done/'`.
- Set aside: move it to `~/.sh-inbox/rejected/` with a `## Hub` section saying why.
- Then on the hub and each node:
  `claude plugin marketplace update super-harness && claude plugin update super-harness@super-harness`
  (over `ssh <node>` for the nodes), and check `claude plugin list` shows the new version.

## Report

Table: node, proposals found, applied, set aside (why), plugin version after. Name the stage
reached (N/4) per node.
