# UH0.6 The interview

Serves: both lines in `objective.md`. Closes every gap intake left in one sitting, so scope,
costs and dates rest on the owner's answers and the short term line isn't held up by a question
asked late.
Runs in: every run, every mode, once per client. Entry: UH0.5 done, `intake.md` has its
Interview gaps.
Agent: writer `scout` · checker `critic`
Skills: `discovery` (phase 1)
STOP: none (the owner answers; nothing is decided here that a later STOP owns)

## Input
- `intake.md` (Interview gaps, Gap table, Data counts, People), `starting-point.md`, `objective.md`
- the add-on questions for each harness in the mode ([UH0 discovery index](uh0-discovery.md))

## Do
- UH0.6a Start the list from intake's Interview gaps. Nothing else enters except UH0.6b and the add-on questions.
- UH0.6b Add each fixed question intake didn't answer:
  - the user surfaces: sales reps, operations (field and office), customer portal, vendor portal; lead nurture and the rep view are their own surface
  - the data counts: records, files, users, per system
  - the money: what they expect to pay, running costs, who pays
  - who owns what: code, accounts, brand
  - the team and stakeholders: who does the work, decides, uses
  - the dates that matter: launch, funding, contract end, swap day
  - what's out
  - the brand: logo, palette, type, or none (feeds [UH0.7](uh0.7-design.md))
  - each add-on's fixed questions for the harnesses in the mode: SH2 mh1.0b to mh1.0h, SH3 mh1.0a1 to a4
- UH0.6c Drop every question intake already answered; cite the source beside it instead.
- UH0.6d Ask the whole list in one batch, each deciding question first with its follow-ups under it ([questions.md](../questions.md) § Ask): the owner, in person or on a call.
- UH0.6e Record each answer in the owner's words, with the date.
- UH0.6f Count the real data with the owner where intake couldn't; a count is a number with its source.
- UH0.6g For each surface in scope, write who uses it, the flow they walk, the views they see.
- UH0.6h For each surface out of scope, write one line why.
- UH0.6i Give each unanswered question a default, or `none:` with its reason, and add it to `run.md` § Open questions; it's sorted by [rule 14](../rules.md).
- UH0.6j Close every scope question by the go. Anything still open then is decided by its default, except a price, pay or task rule: a price stays blank for the owner and holds nothing; a pay or task rule's epic waits for the owner's own sheet and the next epic goes first.
- UH0.6k Fill each "not measured" in `objective.md` that intake or the interview now counts, with its source. A line whose number changes goes back to the owner for a dated yes before UH0.7.

## Output
- `interview.md` in the run folder: the list, each answer with its date, the surfaces, the counts

## Exit
- every item has an answer, a default, or `none:` with its reason
- every surface named in the global list is in or out, and each in has who, flow and views
- every data count is a number with a source, or named with the owner and the step that counts it
- no question appears that intake already answered
- the brand answer is recorded, or "none" (UH0.7 then uses black on white)
- `run.md` § Open questions: every item carries a default, or `none:` with its reason
- no "not measured" in `objective.md` that intake or the interview counted; a changed number has the owner's dated yes
