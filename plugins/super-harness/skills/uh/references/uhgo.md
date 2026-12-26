# uhgo: scan, then run only what's due

Scan this machine and the client's repo first, on any machine:
`node ${CLAUDE_PLUGIN_ROOT}/play/scripts/uh-scan.mjs <client repo>`.

Fix each FAIL row it can: install or update the plugin, move a stale copy to `~/.claude/spares/`
(never delete it), pull. Name the rest as blocks (a login, the owner's identity); never change
the git identity to clear a row. Then run the step its `next:` line names (on "ask", ask the
person every question that step owes in one numbered list, deciding question first, its dependents under it, rule 48) and go on through every owed and due step, one at a time under rule 38,
a fresh session per mini harness, or this one if you can't start another (rule 49). STOPs and gates still hold. A step UH0.8 marked met or past isn't rerun (rule 30).
