---
name: sh-propose
description: >-
  On a node (any machine running the play that isn't the hub), file one proposed change to
  the Super Harness play: a step file, an agent or a skill in this plugin. Writes
  `~/.sh-inbox/YYYY-MM-DD-<slug>.md`; the hub picks it up at its next `sh-sync`. No push, no
  credentials. Use when the hygiene skill finds a play-level fix, when a session learns a
  lesson that belongs in the play, or when someone says "/sh-propose", "propose this to
  the playbook", "send this to the hub".
---

# Propose a change to the play (node side)

The plugin installed on this machine is read only: never edit its files in place
(`~/.claude/plugins/...`), since the next update overwrites them and no other node gets it.
One proposal per change.

## Write it

Path: `~/.sh-inbox/YYYY-MM-DD-<slug>.md` (slug: 2 to 5 words, kebab case). Create the folder.

```markdown
---
node: <scutil --get LocalHostName, or hostname>
date: YYYY-MM-DD
plugin_version: <version from the installed plugin.json>
target: <path inside the plugin, e.g. play/uh/hygiene.md or skills/uh/SKILL.md; "new: <path>" for a new file>
kind: diff | text
---

## Why
The finding, with its number (the session's own words where it helps). No customer names.

## Change
A unified diff against the installed version of `target` (kind: diff), or the full new text
or the exact lines to add and where (kind: text).
```

## Rules

- Make the diff against the installed copy: `diff -u` the installed file against your edited
  copy in the session's scratchpad, never against a file you changed in place.
- No customer, client or person names, no keys, no paths that only exist on this node.
- The proposal is a suggestion. The hub's `sh-sync` applies it, a `critic` checks it, and it
  ships in the next plugin version; then `claude plugin update` brings it back here.
- Say in the session: the file written and that it waits for the hub's next sync.
