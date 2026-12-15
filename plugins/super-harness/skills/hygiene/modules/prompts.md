# Module: prompts (goal hygiene)

Audit sessions for where work lacked a clear goal and burned tokens, then show how to
guide the prompts and agents better and update the skills from what's found.

## 1. Measure (read only)

```bash
python3 ${CLAUDE_PLUGIN_ROOT}/skills/hygiene/scripts/session_audit.py --days 7
python3 ${CLAUDE_PLUGIN_ROOT}/skills/hygiene/scripts/session_audit.py --days 30 --tools
```

Per session: title, turns, tokens (input, cache write, cache read, output), share of
the period's total, cache-read share, user turns, denials and retries, agents spawned,
skills used. Read the token columns right: **cache read** is the session re-reading its
own context every turn. A long session with a huge cache-read share is paying for its
own history, not for new work.

## 2. Flag

| Signal | What it means | Better guidance |
|---|---|---|
| Top 3 sessions take over 40% of tokens | A few long leads carry everything | Hand off at a chapter boundary; spawn fresh sessions with a short brief instead of forking a long one |
| First user message under 12 words, no outcome or stage named | No clear goal | Start with outcome + done-through stage (`3go`, "done = live on X") |
| Many unrelated asks in one session (topic switches) | Session became an inbox | One session per task; route new asks to their own session |
| Same tool error or denial 2+ times in a row | Motion, not progress | Change approach after the second identical failure (loops rule) |
| Checker passes per step over 2 | Brief didn't carry the acceptance test | Put the checker's criteria in the writer's brief |
| Agents spawned with long pasted context | Paying twice for the same context | Point agents at files, not pasted dumps |
| Docs-only or status-only work triggering builds | Spend outside tokens | See the runs module, builds that shouldn't run |
| Skill loaded but its steps skipped, or a trigger phrase that missed the skill | Skill out of date | A diff to the skill (skills module, check 8) |

## 3. Read the worst three

Open the three costliest sessions' transcripts and read the first user message, the
points where direction changed, and the end. For each, write:

- The goal as it should have been stated (one line).
- Where the tokens went (the phase, the loop, the re-reads).
- The prompt, brief or skill change that would have prevented it.

## 4. Output

1. The table from step 1, top 10 sessions by tokens.
2. Three to five findings, each with the number and the better prompt, written out.
3. Diffs to skills, agent files or rules that encode the fix, applied on the operator's yes.

Quote the session's own words when naming a finding. Name what a session did, never who
wrote a prompt.
