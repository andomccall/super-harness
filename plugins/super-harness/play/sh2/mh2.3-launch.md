# SH2 mh2.3 Launch

Serves: `objective.md`, the short term line. Ships the signed list and turns on every capture
point, script and the sales deck, the work that moves the short term number from the first live day.
Runs in: any mode with SH2, solo or combo. Entry: the deal closed: the contract signed and the hand-off in the client's system (d4d); with SH1 in the mix, the first release's users signed in and working, or, when those users only come from the launch, the system live (SH1 mh1.1l4).
Agent: writer `marketer`; `design` (assets, the landing page in the UH0.7 pick); `build` (software) · checkers `critic` · visual check on the `design` part ([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`; `compliance` (every word sheet before layout, anything outbound); `review` plus `/code-review` (code)
Skills: `marketing:draft-content`, `design:ux-copy` (the words, before any layout) · `marketing:email-sequence` · `small-business:speed-to-lead` · `speed-test` (the landing page)
STOP: none (each script, sequence and asset still needs the client's yes before it goes live)

## Input
- the signed contract; `docs/clients/<slug>/sh2/hand-off.md`, `buyer.md`, `offer.md`, `campaign.md`, `capture.md`, `playbook.md`, `sales-deck.md`, `objections.md`; `pricing.md` (the card picked at mh2.2)
- `objective.md`; `directions.md` (the UH0.7 pick, [../uh/uh0.7-design.md](../uh/uh0.7-design.md)); the stack map and jurisdictions in `intake.md`; the company mod `docs/sh/<slug>.md`

## Do
- mh2.3a Run the real message test from `offer.md` (was mh1.2d): five people who fit the audience, put in front of it by the client, read each finalist and say back what it offers; or a live A/B test with its sample size stated. Record each answer in the paper test table. Pick the winner.
- mh2.3b0 Words first ([rule 46](../rules.md)): for each asset and the landing page, `marketer` writes a word sheet for one audience row of `buyer.md`, carrying the winning message from mh2.3a, and `compliance` reads it ([rule 47](../rules.md)) before `design` starts it.
- mh2.3b Work the deliverable list in order. Images, voice and video come through [ai-media.md](ai-media.md), in the UH0.7 pick. Close each line with what shipped, where, and the link.
- mh2.3c Build the landing page in the UH0.7 pick; no new directions. Build it through SH1 mh2 and mh3 (a canvas before code, `review` plus `/code-review`, checked in a browser), or the lite path declared in `run.md`.
- mh2.3d Turn on every capture point: draft each first reply and nurture in the client's voice, `compliance` re-passes it for the jurisdictions in `intake.md` ([../uh/uh0.5-intake.md](../uh/uh0.5-intake.md)) or on the lead list, the client approves it, then it's set in the system the [capture table](capture-table.md) names.
- mh2.3e Turn on the [sales scripts](mh1.3-sales-scripts.md): scripts in the client's CRM, sequences as CRM workflows, the AI caller if one is used, and the sales deck and objection sheet (mh1.4) where the sellers open them, with the card picked at mh2.2 on the price slide. `compliance` re-passes each final version (the mh1.3h pass was on paper) and the client approves it before live.
- mh2.3e1 Until a seller passes [mh3.3](mh3.3-certification.md), only the client owner (or someone already certified) works the leads that come in ([rule 32](../rules.md)); write who works them in `delivered.md`.
- mh2.3f For any user-facing AI frame: verify the paste path per app, ship a paste file with no comments, state the provider's retention line, include the full crisis set (988 call, text and chat, 911, abuse lines, outside the US, young users) and the client's own contact block.
- mh2.3g Move the deal's stage in the client's CRM in the same pass as any step that touches it.

## Output
- `docs/clients/<slug>/sh2/delivered.md` (each line: shipped, where, link, who approved, date)
- `docs/clients/<slug>/sh2/words.md` (each asset's word sheet, its cut lines, and the finished piece's full text)
- the updated paper test table in `offer.md`; the first replies and nurture in `capture.md`; the live deck's link and price slide in `sales-deck.md`

## Exit
- the visual check ([rule 40](../rules.md)) passed and its verdict is in the Step log
- Every asset and page has a word sheet naming its avatar, its text matches the sheet, and `critic` found no line that wasn't for that avatar ([rule 46](../rules.md)).
- Every word sheet in `words.md` has a dated `compliance` read, with no open must change ([rule 47](../rules.md)).
- The real message test has names or a sample size, and ran before launch.
- Every deliverable traces to a signed line, and every signed line has a deliverable.
- No capture point is live without an owner, a response time, a first reply and a nurture.
- No script or sequence is live without the client's yes and a `compliance` re-pass dated after mh1.3h.
- Software and landing pages show the UH0.7 pick or a canvas before code, a `review` pass, and what was seen in the browser at 1280 and 375. "It builds" fails.
- No file in `sh2/` holds a second set of design directions.
- Every AI frame passes the mh2.3f list.
- The live sales deck shows the card picked at mh2.2 and matches the live `playbook.md` version.
- `delivered.md` names who works the leads until a seller passes mh3.3, and nobody else does ([rule 32](../rules.md)).
