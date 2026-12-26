# SH2 device: Outbound compliance

Serves: `objective.md`, both lines. Keeps every call, text, email, recording, testimonial and review that
moves the funnel lawful, so a fine or a carrier block never takes the short term number down.
Runs in: any mode with SH2, solo or combo; read by every step that sends, records or publishes. This is
the one copy of these rules; every other file links here. Entry: a draft outbound item.
Agent: writer `marketer` (drafts) · checker `compliance` (passes or fails each item)
Skills: none
STOP: none (each item still needs its owner's yes before it goes)

## Input
- the draft item (script, sequence, first reply, recording ask, testimonial, review ask or reply)
- the lead's consent field; the stack map's tools
- the jurisdictions in `intake.md` ([../uh/uh0.5-intake.md](../uh/uh0.5-intake.md)), or on the lead list when SH3 doesn't run

## Do
- O1 Name the item's channel and the rules below that apply to it.
- O2 Check each rule line by line; write pass or fail with the line it fails on.
- O3 Read the states and countries from `intake.md` or the lead list; add any state or national rule the checker finds stricter.
- O4 File the pass with its date next to the item. A paper pass (mh1.3h) is re-passed on the final version before live (mh2.3d, mh2.3e). No pass, it doesn't go live.

## The rules

**Calls and texts (TCPA, 47 USC 227 and 47 CFR 64.1200).** A text is a call.
- Marketing calls or texts to a cell phone with an autodialer, and marketing calls with an artificial or prerecorded voice, need the person's prior express written consent. An AI generated voice is an artificial voice (FCC declaratory ruling, February 2024).
- Quiet hours: no sales calls or texts before 8 a.m. or after 9 p.m. in the recipient's local time.
- An AI or prerecorded call names the business at the start and gives a callback number; a telemarketing one offers an automated opt out in the message.
- Consent can be withdrawn any reasonable way ("stop" counts) and is honored within 10 business days.
- Caller ID shows a number that can be called back.

**Do Not Call.** Treat every cell and home number as residential.
- Check call and text lists against the National Do Not Call Registry at least every 31 days, unless the lead gave signed written permission naming the number, or there's an established business relationship (a purchase in the last 18 months, an inquiry in the last 3).
- Keep the company's own do not call list: a written policy, a request honored within 10 business days, kept for 5 years.
- Some states keep their own lists and stricter laws (Florida, Oklahoma and Maryland among them); `compliance` checks each state the list touches.

**Email (CAN-SPAM, 15 USC 7701 and 16 CFR 316).** It covers business to business email too.
- A real sender and honest header, a subject line that isn't deceptive, a clear line that it's an ad (unless they asked for it), and a valid postal address.
- An opt out that works for at least 30 days after sending, honored within 10 business days, never sold or shared, asking for no more than an email address.
- Hiring a vendor to send it doesn't move the liability.

**Recording consent.** Federal law is one party, but where any party is in an all-party state (commonly listed: California, Delaware, Florida, Illinois, Maryland, Massachusetts, Montana, Nevada, New Hampshire, Pennsylvania, Washington; Connecticut, Michigan and Oregon in part), everyone has to know and agree. Check the law of each state people are calling from.
- **The default is notice, given out loud:** everyone hears that the call is recorded, from the app's own announcement (Zoom's "Recording in progress", with its voice prompt set to all participants) or from a person saying so at the start. Staying on after that is treated as the agreement. Nobody has to be asked for a spoken yes, unless a state's row below says so. Where a row says the notice must be in the recording, a person also says "this call is being recorded" once it's running.
- **A standing agreement** with a client that calls are recorded goes on their record once and covers their calls. The announcement still plays.
- **No announcement built in** (phone, in person, some AI notetakers): say it at the start, and again when someone joins late.
- **Someone objects:** stop recording and take notes by hand.
- **A missing spoken yes never stops the process.** The call is filed, the notes are written and its items go on ([comms loop](../uh/comms-loop.md) CM.2 to CM.5). No sign that notice was given: file it, mark it "notice not confirmed", and ask whoever recorded it. Only if the answer is that someone wasn't told, no standing agreement covers them, and anyone was in an all-party state: stop using and sharing that recording, its transcript and its notes. Someone who was on the call writes the items again from memory, and those go on.

**Testimonials and reviews.**
- 16 CFR 255 (Endorsement Guides): a testimonial reflects the person's honest experience as a real user; a results claim is one the client can back up, or the generally expected result is stated; any material connection (pay, free product, discount, staff, family) is disclosed clearly; the 2023 Guides treat procuring or suppressing reviews in a way that distorts what customers think as deceptive, so no gating.
- 16 CFR 465 (Consumer Reviews and Testimonials rule, in force October 2024): no fake or AI written reviews or testimonials, no buying them, no reward conditioned on a positive review, no insider review without its connection disclosed, no review suppression by threats or intimidation, no fake followers or views.
- Platform rules sit on top: Google bans any incentive for a review, selective asking, and reviews of your own business.

**Outside the US.** Canada (CASL) needs consent for most commercial email and text; the UK and EU need consent for most marketing email and text to individuals. `compliance` reads the country's rule before anything goes.


## Rows by state

A state's own rule (a state calling or texting law, its do not call list, its recording consent rule) gets a row here, added by `operator` at SH3 mh1.3g or the first SH2 send into that state, and passed by `compliance`.

| State | Rule | What it adds to the federal rules above | Primary source | Read |
|---|---|---|---|---|
| Maryland | recording consent | all parties give prior consent; notice comes before anything of substance; using or sharing an unlawful recording is its own offense. A client's standing agreement in writing is the strongest record | https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcj&section=10-402 | 2026-12-26 |
| Florida | recording consent | all parties give prior consent; notice comes before anything of substance; using or sharing an unlawful recording is its own offense. A client's standing agreement in writing is the strongest record | https://m.flsenate.gov/statutes/934.03 | 2026-12-26 |
| Washington | recording consent | an announcement to everyone counts as consent, and the announcement has to be in the recording | https://app.leg.wa.gov/RCW/default.aspx?cite=9.73.030 | 2026-12-26 |
| Connecticut | recording phone calls | one of: consent of all parties, in writing or at the start of the recording; a spoken notice at the start that's in the recording; or a repeating tone | https://www.cga.ct.gov/current/pub/chap_925.htm (Sec. 52-570d) | 2026-12-26 |

## Output
- the pass or fail, dated, next to the item in the run folder (`playbook.md`, `capture.md`, `reviews.md`)

## Exit
- Every live outbound item has a dated `compliance` pass beside it.
- Every lead it reaches has a consent field: who said yes, to what, how, when, and the number it covers.
- No rule from this file is copied into another file.
