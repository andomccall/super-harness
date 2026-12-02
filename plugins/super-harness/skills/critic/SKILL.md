---
name: critic
description: Run the Critic on a document, plan, scope, or approach. Use whenever the operator says "/critic", "critique this", "review this doc", "tear this apart", "where is this weak", "poke holes in this approach", "check the SOW", or wants a cold, independent read of a deliverable or a strategy before committing to it. Spawns the standing CRITIQUE-phase checker. Reviews words and plans, not code (use /code-review) and not the build process (use /observe).
---

# Critic: the standing skeptic for docs and approach

This is the agent graph's CRITIQUE phase, made repeatable. It grades documents, plans, scope, and approach before a decision or a signature, so weak claims and gaps get caught while a fix still costs an afternoon.

## The one rule that makes it work

**The writer is never the checker.** Whoever drafted the thing does not get to grade it. So the Critic always runs as a **separate agent** that reads the target cold, never as the drafting session reviewing its own work. Do not "critique it yourself" in the drafting session. Spawn the checker.

## How to run it

1. Identify the target: a file path (a doc, SOW, spec), or a described plan/approach.
2. Spawn the **`critic`** agent (read-only by design) with the target and enough context to judge it on its own terms, but tell it to judge the artifact cold.
3. Ask for the standard shape: 2 to 3 genuine strengths, then a prioritized list of gaps each with a concrete fix, then the reuse/template lesson.
4. Relay the review. If it surfaces fixes, offer to apply them (a separate, owned step, since applying is writing and the Critic never writes).

## Scope, so checkers do not overlap

- **`/critic`** reviews **words and plans**: docs, SOWs, specs, scope, strategy, approach.
- **`/code-review`** reviews **code**.
- **`/observe`** reviews **the build process** (how the operator and Claude work).

## Deliver

Give the operator the two-sided review: what is strong, the prioritized gaps with fixes, and the top improvements to bake into the template or the next round. Lead with the single highest-value fix. Offer to apply the fixes as a separate step.
