# Overrides: skipping a STOP on purpose

A STOP is skipped only with one logged line (decisions). No line, no skip: an agent that finds
a later step started without the earlier STOP closed stops and asks.

## The line

In the run folder's `overrides.md`, one row per skip:

| Date | STOP skipped | By | What runs anyway | What stays locked |
|---|---|---|---|---|
| 2026-11-27 | SH1 mh1.4 (client signs) | the firm owner | SH1 mh2 design, files only | nothing public, nothing sent, no code |

## Rules

- Only the firm owner writes the line, in chat or by their own edit. An agent never adds one for itself.
- "What stays locked" always includes: nothing public, nothing sent to the client or anyone else,
  no money moved, no production change.
- The skipped STOP still runs later. The run's status shows it as owed until it closes.
- The checker rejects any step whose entry STOP is open with no override line.
