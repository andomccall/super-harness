# SH2 device: The AI media pipeline

Serves: `objective.md`, the short term line. Makes the campaign's images, voice and video in
the UH0.7 pick at the running cost the proposal set, so assets ship on the timeline the short term number needs.
Runs in: any mode with SH2, solo or combo. Used at SH2 mh3.1b; the same pipeline makes SH3's weekly
video (SH3 mh3.2h). Entry: the signed asset list and the UH0.7 pick ([../uh/uh0.7-design.md](../uh/uh0.7-design.md)).
Agent: writer `design` · checkers `critic` · visual check ([rule 40](../rules.md)): `design:accessibility-review`, `design:design-critique`; `compliance` for any real face or voice
Skills: none (layouts: [design-rules.md](../design-rules.md) § The tool)
STOP: none (anything public goes through the mh3.3 STOP)

## Owner

The media owner is one named person: the client's admin trained in AI media, or `design` with
the firm owner. Write the owner's name in `delivered.md` before the first asset.

## Input
- `docs/clients/<slug>/sh2/campaign.md` (asset lines), the signed contract (the signed list)
- `directions.md` (the UH0.7 pick); the company mod `docs/sh/<slug>.md` (logo, palette, type, voice)
- each person's written yes for any real face or voice

## Do
- M1 Lock the brand assets from the UH0.7 pick: logo, palette, type, the voice. No new look here.
- M2 Define the avatars: the team, ops, the customers and their settings, the product.
- M3 Pick the AI voices.
- M4 Make the image packs: day in the life sets of 12, with seasonal variants.
- M5 Animate them into intro videos, marketing shorts and training slides.
- M6 Log each tool used and its cost against the proposal's running cost line. Tools are examples, not requirements (Midjourney, Runway, Magnific, ElevenLabs, D-ID). Layouts: per [design-rules.md](../design-rules.md) § The tool.
- M7 Make every face and voice AI made, or used with the person's written yes on file.

## Output
- the media files in `docs/clients/<slug>/sh2/assets/`, each linked from its line in `delivered.md`
- the owner, the tools and the spend per line in `delivered.md`

## Exit
- the visual check ([rule 40](../rules.md)) passed and its verdict is in the Step log
- The owner is named before the first asset.
- Every asset traces to a signed asset line.
- Every real face or voice has a written yes on file.
- Spend per line is at or under the proposal's running cost line, or the overrun is in `run.md` § Open questions.
- Nothing is public before the mh3.3 STOP.
