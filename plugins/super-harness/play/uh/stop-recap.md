# The STOP recap

Serves: both lines in `objective.md`. The owner decides each STOP against the short and long
term lines in 60 seconds, so no decision waits on a read.
Runs in: every STOP, every mode (rule 19). Entry: the step's own Do lines are done except the STOP.
Agent: the step's writer · checker `critic` (and `ledger` when there are numbers)
Skills: `recap`
STOP: the step's own (this file only packages it)

STOP means Show The Owner Progress: a full check-in, never a formality.

## Input
- the step's outputs, `objective.md`, `run.md` § Open questions

## Do
- Write the STOP packet in the run folder (`stop-<step>.md`): what was built against the
  objective and the frozen design, what drifted or got skipped, what's still owed, every open
  question in one batch with a default, and the one decision only the owner makes.
- Write the script: under 1,200 characters, the owner's name never, numbers rounded and said
  the way a person says them, ends on the one decision.
- Render it to `stop-<step>-recap.m4a` beside the packet. The tool in use is named in the packet
  (for example the Mac's built-in voice, `say`, or a paid voice service).
- Re-render after any change to the script.
- Hand the packet and audio to the firm owner. When the STOP is the client's, it reaches them only
  on the firm owner's send (a send to a customer is gated, [gates](../gates.md)).

## Output
- `<run>/stop-<step>.md` and `<run>/stop-<step>-recap.m4a`

## Exit
- the packet names the one decision and has every open question with a default
- the audio exists, runs under 65 seconds, and matches the script
- every number in the script matches the packet (`ledger` when there are numbers)
- nothing went to a client without the firm owner's send
