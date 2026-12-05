# UH0.5 Intake

Serves: both lines in `objective.md`. Reads everything that already exists, so the interview asks
only what's missing and the work that moves the short and long term lines matches what was
asked, promised and built.
Runs in: every run, every mode, once per client; every harness reads its output and never redoes
it. Entry: UH0.4 done.
Agent: writer `scout` · checker `critic`
Skills: `discovery` (phases 1a and 2)
STOP: none (the access asks are your sends; see UH0.5q)

## Input
- `starting-point.md`, `run.md`, `objective.md`, the company mod
- the client's folder, repo, live systems, docs, and their email, Slack, transcripts and Drive

## Do
- UH0.5a Index the client's folder in place. Never move or rename an original.
- UH0.5b Sweep the code, read only: `git fetch`, branches, open PRs, deploy config, the live app with `curl`.
- UH0.5c Sweep the docs: plans, specs, STATUS, proposals, contracts, PDFs, designs, artifacts.
- UH0.5d Sweep the calls and conversation, filtered by the client's name and domain: email, Slack, meeting transcripts (the firm's CRM call log, or the Zoom connector's recordings and transcripts), Drive.
- UH0.5e Sweep the live systems they run (site, CRM, booking, books), read only, with the login they gave or the public URL.
- UH0.5f Run the sweeps in parallel, read only. Send nothing, reply to nothing.
- UH0.5g Find builds by listing folders, never from an index.
- UH0.5h Write a dated timeline: every version and decision, each with its source.
- UH0.5i List the people: name, role, what they decide, how they're reached. Then the headcount: employees and contractors, not AI agents, as one number with its source (payroll, the org chart, the owner's count). SH1 mh1.3b2 and SH3 sizes.md read it here.
- UH0.5j Count the data found per source: records, files, GB, users.
- UH0.5k Reconcile three ways: what's asked now, what was promised (proposals, emails, calls), what exists (code, live systems).
- UH0.5l Write the gap table, one row per gap, both sides sourced, one of: asked and built, asked not built, built never asked, promised but not in scope, two answers for one thing, a doc that disagrees with the live system.
- UH0.5m Write the stack map, one row per function they run today: CRM, website, email sender, phone tool, booking tool, review platforms, books, payroll, HR, applicant tracking, recruiting, learning, compliance, anything else in use.
- UH0.5n Give each stack row: the tool, who uses it, monthly cost, verdict (keep, extend, replace, park). Give the website row where its forms send leads today.
- UH0.5o Record any secret found by name only. Never paste a value.
- UH0.5p Write the interview gaps: every question intake couldn't answer and every contradiction, each with its source. This is the only list UH0.6 asks from. Every gap table row is either an interview gap or marked resolved with its one line reason.
- UH0.5q Access asks (when the build replaces a platform): draft an audit log export and shadow access, one person per role, in `access-asks.md`. The firm owner sends them. The replacement inventory (SH1 mh1.1f) waits for the data; everything else continues. A spreadsheet being replaced: the file and its edit history are the export, with no shadow access; mh1.1f runs the day it's shared.
- UH0.5r Write § Jurisdictions: every state and country the client operates in, employs in, and sells to, each with its source (intake, the lead list). The `compliance` checker reads it there.

## Output
- `intake.md` in the run folder, sections in this order: Sources, Timeline, People, Data counts,
  Gap table, Stack map, Jurisdictions, Interview gaps
- `access-asks.md` (when a platform is replaced): each ask, the role it covers, sent date (the firm owner's)

## Exit
- every source is a link or a path
- every timeline line has a date and a source
- the headcount is a number with a source
- every gap row cites a source on both sides
- every stack row has a tool, a user, a cost (or "unknown") and a verdict; the email sender,
  phone, booking, review, books, payroll and HR rows are filled or "none"
- a search of `intake.md` for key shaped strings finds no secret value
- every interview gap cites the source that raised it
- a sweep the main session can run holds UH0.6 in run.md until its results are in intake.md; one blocked on a login only the owner can fix is a login block in run.md (what, the one step, whose) and doesn't hold UH0.6; neither becomes an interview question
- § Jurisdictions lists every operating, employing and selling state or country with a source, or "none found" with what was searched
- a replaced platform has `access-asks.md` with one shadow ask per role (a spreadsheet: the file share ask only); nothing in it was sent by an agent
