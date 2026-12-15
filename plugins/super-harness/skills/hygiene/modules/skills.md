# Module: skills

Every skill under 100 lines and used for one specific thing. Scope: `~/.claude/skills/`,
each repo's `.claude/skills/`, and installed plugin skills (super-harness). Skip
vendor plugins the operator doesn't edit (anthropic-skills, figma, small-business, etc.)
except for the overlap check.

## Checks

1. **Length.** `SKILL.md` over 100 lines: propose moving detail into a reference file
   it points at, so the skill stays a router. Reference files also under 100.
2. **One job.** The description names one task and its triggers. A skill doing two
   unrelated things: propose a split. A description that doesn't say when to use it:
   rewrite it with the trigger phrases the operator actually types (pull them from transcripts).
3. **Overlap.** Two skills whose triggers collide (a user skill and a plugin skill both
   answering "clean up"). Say which wins and narrow the other's description.
4. **Used.** Count invocations over 30 days from transcripts (`Skill` tool calls and
   `/name` user messages). Never used in 30 days and not seasonal: propose cutting.
5. **Dead references.** Every path, script, connector tool and file a skill names
   exists. Missing: fix or flag.
6. **Machine fit.** A skill that names paths only on the laptop (`~/.os`) run on a
   mini: it says so on its first line, or it's a finding.
7. **Restating rules.** Lines that copy a rule already loaded from `CLAUDE.md` or
   `rules/`: cut them and point instead.
8. **Updated from findings.** The prompts module's fixes that belong in a skill (a
   step that's always skipped, a trigger that's always missed): write the diff here.

## Script

```bash
python3 ${CLAUDE_PLUGIN_ROOT}/skills/hygiene/scripts/kit_scan.py
```

Prints lines per skill and agent, frontmatter gaps and dead paths. Usage counts come
from `scripts/session_audit.py --tools`.

## Report

Table: skill, lines, one job (y/n), 30-day uses, dead refs, call. Diffs on the operator's yes.
