---
name: recap
description: "Write and render the 60 second audio recap that every Super Harness STOP ships, plus the STOP packet it summarizes. Use at any STOP, or for \"the recap\", \"an audio recap\" or \"the STOP packet\"."
---

# The STOP recap

Step file (owns the packet's contents and the exit): `${CLAUDE_PLUGIN_ROOT}/play/uh/stop-recap.md`.
The packet and audio reach a client only on the operator's send.

## Do
1. Write `stop-<step>.md` in the run folder. It opens with the rule 52d table (Item, Status with N/4, Waits on; open work and what finished at this STOP), then: what was built against `objective.md` and the frozen
   design; what drifted or got skipped; what's still owed is the table's open rows, never listed again; every `open`, `late` and `LO`
   question this STOP needs, in one batch, each with a default or why it has none, and a count of those set aside; the one decision only the owner makes.
   The questions are answered in this chat; once the answers are logged in `run.md`, the lead's message ends: "Type `/clear`, then `<command>`: the run picks up from `run.md` in a fresh chat." `<command>` is the `Command:` line in `run.md` (the harness command the person typed, with its stop point, e.g. `/sh1 mh1-mh4`), or `/uh` when none is logged (rule 52c).
2. Write the script at the end of that file: under 1,200 characters. Start with the step and where
   it stands. Say numbers the way a person says them ("twenty two thousand"). No names of the
   owner. End on the one decision.
3. Render it, beside the packet:
   ```bash
   say -v Samantha -r 185 -f script.txt -o recap.aiff && afconvert -f m4af -d aac recap.aiff stop-<step>-recap.m4a
   ```
   `script.txt` is a scratch copy of the packet's script, in `scratchpad/<agent-id>/`
   (`scratchpad/main-<step>/` when the main session runs it, as it has no agent id); the packet holds the real one. Check the length with
   `afinfo stop-<step>-recap.m4a | grep duration`.
4. Name the tool in the packet (Mac `say`, Samantha). A paid voice service needs the operator's yes and a cap first.
5. Any change to the script: render again.

## Exit
- the packet names the one decision; every question this STOP needs has a default or why it has none, and those set aside are counted
- the audio exists, under 65 seconds, and matches the script
- numbers in the script match the packet (`ledger` checks when there are numbers)

## Where it runs
Any STOP (rule 19): SH1 mh1.3, mh2.4, mh4.4, SH2 STOPs (mh1.4, mh2.2, mh2.4h, mh3.3, mh4.4), SH3 STOPs, UH0.2.
