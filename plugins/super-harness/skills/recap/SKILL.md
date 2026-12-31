---
name: recap
description: "Write the STOP packet that every Super Harness STOP ships (the written recap; no audio since 2026-12-31). Use at any STOP, or for \"the recap\" or \"the STOP packet\"."
---

# The STOP packet

Step file (owns the packet's contents and the exit): `${CLAUDE_PLUGIN_ROOT}/play/uh/stop-recap.md`.
The packet reaches a client only on the operator's send. No audio recap: dropped 2026-12-31, it wasn't effective. Never render one.

## Do
1. Write `stop-<step>.md` in the run folder. It opens with the rule 52d table (Item, Status with N/4, Waits on; open work and what finished at this STOP), then: what was built against `objective.md` and the frozen
   design; what drifted or got skipped; what's still owed is the table's open rows, never listed again; every `open`, `late` and `LO`
   question this STOP needs, in one batch, each with a default or why it has none, and a count of those set aside; the one decision only the owner makes.
   The questions are answered in this chat; once the answers are logged in `run.md`, the lead's message ends: "Type `/clear`, then `<command>`: the run picks up from `run.md` in a fresh chat." `<command>` is the `Command:` line in `run.md` (the harness command the person typed, with its stop point, e.g. `/sh1 mh1-mh4`), or `/uh` when none is logged (rule 52c).

## Exit
- the packet names the one decision; every question this STOP needs has a default or why it has none, and those set aside are counted
- numbers in the packet tie to their source (`ledger` checks when there are numbers)

## Where it runs
Any STOP (rule 19): SH1 mh1.3, mh2.4, mh4.4, SH2 STOPs (mh1.4, mh2.2, mh2.4h, mh3.3, mh4.4), SH3 STOPs, UH0.2.
