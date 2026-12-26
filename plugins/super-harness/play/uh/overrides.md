# Overrides: skipping a STOP on purpose

A STOP is skipped only with one logged line (decisions). No line, no skip: an agent that finds
a later step started without the earlier STOP closed stops and asks.

## The line

In the run folder's `overrides.md`, one row per skip:

| Date | STOP skipped | By | What runs anyway | What stays locked |
|---|---|---|---|---|
| 2026-11-27 | SH1 mh2.4 (design frozen) | the firm owner | SH1 mh3.1 on a side branch, one epic | nothing public, nothing sent, no merge |

## Rules

- Only the firm owner writes the line, in chat or by their own edit. An agent never adds one for itself. It may copy in a line the firm owner already set in writing (a run's brief), quoting where it's from.
- "What stays locked" always includes: nothing public, nothing sent to the client or anyone else,
  no money moved, no production change.
- Two lines skip nothing, so the bullet above doesn't lock the build after the yes. One says whose yes a STOP takes: "SH1 mh2.4: the
  operator's `4go` is the yes". One joins two STOPs: "SH1 mh1.3 is asked at mh2.4". The STOP still
  runs, the packet is still shown, and until its yes everything above stays locked. After it, the
  scope yes for new work and every gate, a production migration included, still wait for their own yes.
- The skipped STOP still runs later. The run's status shows it as owed until it closes.
- The checker rejects any step whose entry STOP is open with no override line.
