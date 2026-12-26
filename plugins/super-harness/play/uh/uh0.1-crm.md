# UH0.1 The client in the firm's CRM

Serves: both lines in `objective.md`. Nothing gets nurtured, priced or built toward either line
for someone who isn't in the CRM; this is the firm's own house first (rule 33).
Runs in: every run, every mode, after UH0.0 or [UH0.8](uh0.8-resume.md) (and after [Setup Code](setup-code.md) for anyone not on Claude
Code). Entry: a name and one way to reach them, and `profile.md` from [UH0.0](uh0.0-profile.md) (or [UH0.8](uh0.8-resume.md) marked UH0.0 past).
Agent: writer: the main session (needs Write for run.md and access to the CRM) · checker `critic`
Skills: `crm-setup`
STOP: none

## The phase bar

Five phases, left to right, like an install tracker. One is current; the ones
before it show done with their date.

| Phase | Moves here when | Moves the step |
|---|---|---|
| Prospect | the record is made (statuses inside it: new, nurturing, call booked) | UH0.1 |
| Proposal sent | the proposal goes to the client | SH1 mh1.3, or SH2 d2 or SH3 mh1.0 with no SH1 |
| Contract sent | the contract goes to the client | SH1 mh1.4a, or SH2 d3 or SH3 mh1.0 with no SH1 |
| Contract signed | the client signs | the contract STOP |
| Payment received | the first payment clears in billing | SH2 d4, or the first invoice paid |

Lost is an exit from any phase, with a reason. No deposit gate: Payment received is
tracked, never a gate. No deposit line or clause is written unless the firm owner sets one at the price
STOP, and work waits on payment only when the signed contract says so.

## Input
- the lead: name, company, how they came in (source), one contact

## Do
- UH0.1a Search the CRM for the company first; never make a second record.
- UH0.1a2 Link `profile.md` on the record and fill vertical and source from it.
- UH0.1a3 Fill the company's Brand card from UH0.0e: the logo file (saved from their site, SVG or PNG), palette with hex, type, and the source URL.
- UH0.1a4 Add the UH0.0b team as contacts on the company: name, role, public link. A contact with no public email is left without one; never guess an address.
- UH0.1b Add the prospect: name, company, contact, source, vertical, owner (the firm owner), next step.
- UH0.1c Set phase Prospect, status new; log the first touch with its date.
- UH0.1d Set the consent fields before any outreach: who said yes, to what, how, when
  ([../sh2/outbound-compliance.md](../sh2/outbound-compliance.md)).
- UH0.1e Set a nurture: the next touch date and what it is. No date, no nurture.
- UH0.1f Make the run folder `docs/clients/<slug>/` with `run.md` (mode blank until UH0.3, § Open questions and § Decisions empty, in the shape of [questions.md](../questions.md) § Tables).
- UH0.1g Make the company mod `docs/sh/<slug>.md` from the 14 audit items, each filled or "unknown", and add its row to the firm's mods table.
- UH0.1h Write in `run.md` who will own the repo, the Vercel team and the Supabase org. After signing the run moves where the [glossary](../glossary.md)'s Run folder line puts it.
- UH0.1i Resumed at [UH0.8](uh0.8-resume.md): skip UH0.1a2 to a4, c, e and f; fill the record from the
  client repo's `run.md`. Set the phase to Contract signed with the contract's date (Payment received
  with the first paid invoice's date when there is one). The next touch is the next
  monthly check-in's date ([SH4 mh1.5](../sh4/mh1.5-check-in.md)). Earlier phases without a date read "before the play". Hand the record URL
  and the UH0.1h owners to the client's session, which writes them into that `run.md` as the client.

## Output
- the CRM record on its phase, `docs/clients/<slug>/run.md` (resumed: none), and `docs/sh/<slug>.md`

## Exit
- one record for the company, phase set, owner set, next touch dated (resumed: per UH0.1i)
- consent filled in its fields, or marked "no outreach yet"
- `run.md` exists, links the record (resumed: the URL handed to the client's session), and names the repo, Vercel and Supabase owners
- the mod exists with all 14 items filled or "unknown", and has its row in the mods table

## If the CRM lacks the phase bar or the fields

A CRM pipeline that holds new, nurturing, call booked, proposal, contract out, signed, lost, with
no Payment received phase and no bar, maps:
Prospect = new, nurturing or call booked; Proposal sent = proposal; Contract sent = contract
out; Contract signed = signed; Payment received = the first paid invoice in billing.
Prospect fields (source, vertical, owner, consent, recording consent, opt-out, lost reason) belong
in real fields; a CRM without one keeps it in the next step line until the field exists.
