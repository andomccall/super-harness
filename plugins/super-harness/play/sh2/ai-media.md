# SH2 device: The AI media pipeline

Serves: `objective.md`, the short term line. Makes the campaign's images, voice and video in
the UH0.7 pick at the running cost the proposal set, so assets ship on the timeline the short term number needs.
Runs in: any mode with SH2, solo or combo. Used at SH2 mh2.3b and for the SH2 lesson videos (mh3.2f); the same pipeline makes SH3's weekly
video (SH3 mh3.2h). Entry: the signed asset list and the UH0.7 pick ([../uh/uh0.7-design.md](../uh/uh0.7-design.md)).
Agent: writer `design`, `marketer` (every word on screen or spoken) · checkers `critic` · visual check ([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`; `compliance` for the words before production, and any real face or voice
Skills: `marketing:draft-content`, `design:ux-copy` (the words) (layouts: [design-rules.md](../design-rules.md) § The tool)
STOP: none (anything public goes through the mh2.4h STOP)

## Owner

The media owner is one named person: the client's admin trained in AI media, or `design` with
the firm owner. Write the owner's name in `delivered.md` before the first asset.

## Input
- `docs/clients/<slug>/sh2/buyer.md`, `campaign.md` (asset lines), the signed contract (the signed list)
- `directions.md` (the UH0.7 pick); the company mod `docs/sh/<slug>.md` (logo, palette, type, voice)
- each person's written yes for any real face or voice

## Do
- M0 Words first ([rule 46](../rules.md)): `marketer` writes each script, caption and on-screen line for one audience row of `buyer.md` (SH3's weekly video: the role being trained; SH2 lessons: the seller in their first two weeks) and `compliance` reads them ([rule 47](../rules.md)) before any image, voice or video is made.
- M1 Lock the brand assets from the UH0.7 pick: logo, palette, type, the voice. No new look here.
- M2 Define the on-screen characters: the team, ops, the customers and their settings, the product. (Not the avatar of rule 46, who is the person the piece is for.)
- M3 Pick the AI voices.
- M4 Make the image packs: day in the life sets of 12, with seasonal variants.
- M5 Animate them into intro videos, marketing shorts and training slides.
- M6 Log each tool used and its cost against the proposal's running cost line. Tools are examples, not requirements (Midjourney, Runway, Magnific, ElevenLabs, D-ID). Layouts: per [design-rules.md](../design-rules.md) § The tool.
- M7 Make every face and voice AI made, or used with the person's written yes on file.

## Output
- the media files in `docs/clients/<slug>/sh2/assets/`, each linked from its line in `delivered.md`
- `docs/clients/<slug>/sh2/words.md` (each asset's word sheet, its cut lines, and the finished piece's full text)
- the owner, the tools and the spend per line in `delivered.md`

## Exit
- the visual check ([rule 40](../rules.md)) passed and its verdict is in the Step log
- Every script and on-screen line matches its word sheet ([rule 46](../rules.md)).
- The owner is named before the first asset.
- Every asset traces to a signed asset line.
- Every real face or voice has a written yes on file.
- Spend per line is at or under the proposal's running cost line, or the overrun is in `run.md` § Open questions.
- Nothing is public before the mh2.4h STOP.
