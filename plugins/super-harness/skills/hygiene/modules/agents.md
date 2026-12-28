# Module: agents

Every agent has one role, mapped instructions, and a lane. Scope: `~/.claude/agents/`,
each repo's `.claude/agents/`, and installed plugin agents (super-harness).

## 1. The role map

Build one table across every agent definition found:

| Agent | Source | Writer or checker | Owns (paths or surface) | Never does | Tools | Lines |
|---|---|---|---|---|---|---|

Read each file's frontmatter (`name`, `description`, `tools`) and body for the rest.

## 2. Checks

1. **One role.** The description says what it does and when to spawn it in one
   paragraph. Two unrelated jobs in one agent: propose a split.
2. **Writer or checker, never both.** A writer commits, pushes, opens the PR and stops;
   its file says it never merges. A checker never edits what it checks; its tools have no
   Edit or Write. Mismatch between the stated role and the `tools` line is a finding.
3. **Owned paths named.** A writer names the paths or surface it owns. Two writers
   owning one surface (schema, shared config, shared types) is a finding.
4. **Gates present.** Agents that can reach production name the gates (no production
   apply, no key rotation, no sends). Missing: add the line.
5. **Overlap.** Two agents whose descriptions would both match the same request (repo
   agent vs plugin agent, e.g. `db` in both). Say which wins where and propose making
   one defer to the other.
6. **Under 100 lines**, and no restating of rules that load anyway (CLAUDE.md, rules/).
7. **Used.** Count spawns per agent over 30 days from transcripts (`subagent_type` in
   Agent tool calls). Never spawned: propose cutting or merging.
8. **Leftovers.** Agent worktrees and scratch DBs left after the agent finished (from
   the runs module): name the agent and add the cleanup line to its file.
9. **Generalists.** An agent whose description would match most requests, or that names
   no lane, no owned paths and no skills it calls. Count them: the share of agents that
   are generalist is the headline number. Also
   count spawns of the built-in `general-purpose` and `claude` agents from transcripts:
   each one is a task no specialist was mapped to. For each, propose the specialist it
   should have been, or a new one.
10. **Skills mapped.** Every specialist names the skills it calls (`super-harness:critic`,
   `intake`, `numbers`) and when. An agent with no skills named, or naming one that
   doesn't exist, is a finding. Output a matrix: agent by skill.
11. **Tools fit the step.** Each step that names the agent: its Do lines need tools the
   agent has (Write for a new file, Bash, Skill to call a skill, the browser). A writer
   without Write, or an agent told to call skills without the Skill tool, is a finding.
   So is a tool in its `tools` line that no step it's named in needs: propose removing it. No `tools` line means it gets
   every tool: propose the list its steps need.
12. **Writes stay in its lane.** Every Output path the agent writes is inside the repo or
   run folder its step names, never `~/` or another repo.
13. **Available where it runs.** Every agent a step names resolves on the machine that
   runs the step (a writer: the project's swap in `.claude/super-harness.json`, the project's own, `~/.claude/agents/`, then
   the plugin; a checker: the plugin only). Repo-only agents a
   plugin step names, and two copies of one agent that differ (diff them), are findings.
14. **No stale marks, and the right checker.** No "(NEW)" or "(unverified)" beside an
   agent or skill name (agents read it as leave to skip). A step whose output is visual
   has a visual checker (rule 40), not only `critic`.

## 3. Output

The role map, then findings as diffs to the agent files. The "never merges to main"
lines are intentional: never propose removing them. Apply on the operator's yes.
