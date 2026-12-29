# UH0.1 Who it's for, and the client in the CRM

Serves: both lines in `objective.md`. Names who the work is for and what they've agreed, and keeps an
outside client where nobody forgets them (rule 33).
Runs in: every run, every mode, after UH0.0 or [UH0.8](uh0.8-resume.md) (and after [Setup Code](setup-code.md) for anyone not on Claude
Code). Entry: a name and one way to reach them, and `profile.md` from [UH0.0](uh0.0-profile.md) (or [UH0.8](uh0.8-resume.md) marked UH0.0 past).
Agent: writer: the main session (needs Write for run.md and access to the CRM) · checker `critic`
Skills: `crm-setup` (own business, no outside client: log `n/a: own business`)
STOP: none

## The phase bar

Your own business needs no client record: skip the bar. For an outside client, four phases, left to right, like an
install tracker. One is current; the ones before it show done with their date.

| Phase | Moves here when | Moves the step |
|---|---|---|
| Prospect | the record is made (statuses inside it: new, nurturing, call booked) | UH0.1 |
| Scope agreed | the client says yes to the scope | SH1 mh1.3, else SH2 mh2.2, else SH3 mh1.0b3 |
| In delivery | the first step after the go starts | SH1 mh3.1, SH2 mh2.3 or SH3 mh1.0d |
| Live | the first thing is in use | SH1 mh3.4 or SH2 mh2.3 |

The lead of the run moves the phase with `crm-setup` the same day it logs the step in the last column, with a dated line in `run.md`; no
other step carries it. Lost and left are exits from any phase, with a reason. No phase waits on a paper or a payment. A CRM with its own phases keeps
them; map these four onto it.

## Input
- `profile.md`; for an outside client, the lead: name, company, how they came in (source), one contact

## Do
- UH0.1a0 Make the run folder and run [business terms](business-terms.md). It says who the work is for. Your own business: skip UH0.1a to e; the brand stays in `profile.md`.
- UH0.1a Search the CRM for the company first; never make a second record.
- UH0.1a2 Link `profile.md` on the record and fill vertical and source from it.
- UH0.1a3 Fill the company's Brand card from UH0.0e: the logo file (saved from their site, SVG or PNG), palette with hex, type, and the source URL.
- UH0.1a4 Add the UH0.0b team as contacts on the company: name, role, public link. A contact with no public email is left without one; never guess an address.
- UH0.1b Add the prospect: name, company, contact, source, vertical, owner (the firm owner), next step.
- UH0.1c Set phase Prospect, status new; log the first touch with its date.
- UH0.1d Set the consent fields before any outreach: who said yes, to what, how, when
  ([../sh2/outbound-compliance.md](../sh2/outbound-compliance.md)).
- UH0.1e Set a nurture: the next touch date and what it is. No date, no nurture.
- UH0.1f Write `run.md` in the run folder (mode blank until UH0.3, § Open questions and § Decisions empty, in the shape of [questions.md](../questions.md) § Tables).
- UH0.1f2 Make the starter Build Hub ([build-hub.md](../sh1/build-hub.md) hub0) and write its link in `run.md`, unless `run.md` already links one (UH0.8a3): then update it in place. It's how the person sees where the run is from the first step on.
- UH0.1g Make the company mod `docs/sh/<slug>.md` from the 14 audit items in [the company mod template](../templates/company-mod.md), each filled or "unknown" with the step that will fill it, and add its row to the firm's mods table.
- UH0.1h Write in `run.md` who will own the repo, the Vercel team and the Supabase org. The run sits, and moves after the go, where the [glossary](../glossary.md)'s Run folder line puts it.
- UH0.1i Resumed at [UH0.8](uh0.8-resume.md): skip UH0.1a2 to a4, c, e and f; fill the record from the
  client repo's `run.md`. Set the phase to In delivery, or Live with the live date, whichever the evidence shows. The next
  touch is the next monthly check-in's date ([SH4 mh1.5](../sh4/mh1.5-check-in.md)). Earlier phases without a date read "before the play". Hand the record URL
  and the UH0.1h owners to the client's session, which writes them into that `run.md` as the client.

## Output
- in the run folder, `business.md`, and `run.md` (resumed: UH0.8 wrote it), `docs/sh/<slug>.md`, and for an outside client the CRM record on its phase

## Exit
- `business.md` names who the work is for; an outside client has one record for the company, phase set, owner set, next touch dated (resumed: per UH0.1i)
- consent filled in its fields, or marked "no outreach yet"
- the starter Build Hub exists and `run.md` links it
- `run.md` exists, links the record when there is one (resumed: the URL handed to the client's session), and names the repo, Vercel and Supabase owners
- the mod exists with all 14 items filled or "unknown", and has its row in the mods table

## A record from before 2.35.0

Its phase isn't rewritten. Proposal sent and Contract sent read as Prospect; Contract signed and Payment received read as In
delivery, or Live once something is in use. The next move uses the new bar. Prospect fields (source, vertical, owner, consent, recording
consent, opt-out, lost reason) belong in real fields; a CRM without one keeps it in the next step line until the field exists.
