# SH2 mh3.3 Quiz and certification

Serves: `objective.md`, the short term line. Proves each seller knows the product, the scripts and
the deck before a live lead reaches them, so no lead the campaign paid for is lost to someone
untrained.
Runs in: any mode with SH2, solo or combo; for every person who sells or presents, the owner
first. Entry: `lessons.md` (mh3.2).
Agent: writer `marketer` · checkers `critic` (the quiz, the scoring, every pass), `compliance` (recorded calls used for scoring)
Skills: `recap` (the STOP packet and audio)
STOP: the client owner takes the certification first and approves the pass bar.

The one copy of [rule 32](../rules.md): **nobody takes live leads before passing their
certification.** For a sales role this is that certification; SH3 links here for sellers and keeps
its own go-live check for other roles ([../sh3/talent-funnel.md](../sh3/talent-funnel.md) tf5).

## Input
- `docs/clients/<slug>/sh2/lessons.md` (the quiz tags), `lms.md` (who's enrolled, who signs off), `playbook.md` (the script and its version), `sales-deck.md`, `objections.md`

## Do
- mh3.3a Write the quiz from the lessons' tags: questions on the product, each script stage, the objections and the deck, each with its answer and the lesson it comes from.
- mh3.3b Write the role play or call review: a scorer plays the buyer through the five stages of `playbook.md`, or scores a real recorded call (consent per [outbound-compliance.md](outbound-compliance.md) § Recording consent), stage by stage against the script on a scoresheet.
- mh3.3c Propose the pass bar: the quiz score and the role play score per stage a seller needs, and what a retake waits on (the lesson for the stage they missed).
- mh3.3d Write the STOP packet: the quiz, the scoresheet, the proposed pass bar. The client owner takes the quiz and the role play first, scored by the firm owner or a named scorer, then approves the bar or sets their own. Render the 60 second recap with `recap` ([../uh/stop-recap.md](../uh/stop-recap.md)); the packet and audio reach the client only on your send.
- mh3.3e Certify each enrolled seller against the approved bar: one row per attempt in `certifications.md` with the person, the role, the script version, the score, the scorer and the date. A pass row is what mh3.4 assigns leads against.
- mh3.3f When the script version changes, every certified seller re-certifies on the new version before their next lead at a changed stage.

## Output
- `docs/clients/<slug>/sh2/certifications.md` (person, role, script version, score, scorer, date, pass or retake)
- the quiz and the scoresheet in `lessons.md` § Certification
- `docs/clients/<slug>/sh2/stop-mh3.3.md` and `stop-mh3.3-recap.m4a`

## Exit
- Every quiz question traces to a lesson; the role play covers all five stages of the script.
- The client owner's own attempt is the first row in `certifications.md`, and their yes to the pass bar, with its date, is in `stop-mh3.3.md`, or a skip line is in `overrides.md`.
- Every row names the script version, and it's the live version or a re-certification is owed and dated.
- Every pass has a scorer who isn't the person scored.
- A recorded call used for scoring has consent on file.
- `critic` rejects anyone on live leads with no pass row in `certifications.md`.
- The recap audio is in the run folder, and the packet went to the client on your send.
