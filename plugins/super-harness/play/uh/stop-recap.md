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
- recap0 Open the packet with the agreed aim: `objective.md`'s two lines word for word, with the date they were agreed (at UH0.2's own STOP: "proposed, not agreed yet"). Under them, one line on whether this step still builds that aim. Anything narrower than the agreed aim (a feature, a surface or a user dropped, a line reworded smaller) is named there as drift, with the owner's own dated words agreeing to it, or as a question this STOP asks.
- recap0a Check the Build Hub shows this step, the same as `run.md`. Once UH0.2 is met, the aim and the rough look are on it too. A stale Hub is brought up to date before the packet goes out ([build-hub.md](../sh1/build-hub.md) hub0).
- recap1 Write the STOP packet in the run folder (`stop-<step>.md`): what was built against the
  objective and the frozen design, what drifted or got skipped, what's still owed, every
  `open`, `late` and `LO` question this STOP needs in one batch, in the rule 48 shape ([questions.md](../questions.md)
  § Ask), a count of those set aside, and the one decision only the owner makes. A price anchor the client heard is quoted in the client's own words and scope, never a number that only matches it. A question the packet asks the client reads the same in the packet and in run.md.
- recap2 Write the script: under 1,200 characters, the owner's name never, numbers rounded and said
  the way a person says them, ends on the one decision.
- recap3 Render it to `stop-<step>-recap.m4a` beside the packet. The tool in use is named in the packet
  (for example the Mac's built-in voice, `say`, or a paid voice service).
- recap4 Re-render after any change to the script.
- recap5 Hand the packet and audio to the firm owner. When the STOP is the client's, it reaches them only on
  your send (a send to a customer, a gate).

## Output
- `<run>/stop-<step>.md` and `<run>/stop-<step>-recap.m4a`

## Exit
- the packet opens with `objective.md`'s two lines word for word, and any narrowing is drift with the owner's dated words or a question in this batch; `critic` compares the step's output against those lines, not against the last packet
- the Build Hub's step matches `run.md`
- the packet names the one decision and has every `open`, `late` and `LO` question this STOP needs, each with a default or why it has none, and the count set aside
- the audio exists, runs under 65 seconds, and matches the script
- every number in the script matches the packet (`ledger` when there are numbers)
- nothing went to a client without your send
