# SH1 mh1.1e People and access

Serves: both lines in `objective.md`. A build with users can't hit a short term adoption line if people can't be
invited, given a role, or trust the terms; this scopes all of it into the first release
([rule 16](../rules.md)).
Runs in: every mode with SH1, inside UH0 discovery as SH1's add-on, for any build with users. Entry: UH0.6 done.
Agent: writer `scout` · checker `critic`, plus `compliance` when UH0.4e marked regulated data
Skills: `discovery`
STOP: none (the owner approves the fine print in the mh2.4 packet)

## Input
- `interview.md` (surfaces, people), `intake.md` (data counts, stack map), `starting-point.md`, `business.md` (what users agree to and how they pay, UH0.1a0)

## Do
- mh1.1e1 Write the team verbs: add, invite, change role, deactivate on the way out.
- mh1.1e2 If the build holds HR records, list every field (role, pay, date of birth, SSN, address, phone, email, contractor, full or part time) and who sees each.
- mh1.1e3 Mark each sensitive field masked on screen, encrypted, and every view or change logged.
- mh1.1e4 Write onboarding: what a new user sees from the invite to their first real action.
- mh1.1e4a Write sign-in per [rule 42](../rules.md): Sign in with Google, plus an email and password account with a reset that works; on an iOS app that offers Google, also Sign in with Apple (App Store guideline 4.8). A one-time email link or code is a fallback, never the only way in. Name how long a session stays signed in on the same device.
- mh1.1e5 Read `business.md` first and copy how it's paid from there. Ask only what it doesn't say: free, card, invoice, per seat or a plan; and whether there's a trial.
- mh1.1e6 List the roles and what each can do, one row per role.
- mh1.1e7 Write who sees whose data: other people's entries, only their team's, or their own only.
- mh1.1e8 Start the role by route matrix: one row per role, one column per surface, each cell see, edit or none. mh4.2 checks the live app against it.
- mh1.1e9 Mark every access rule as enforced in the database (row level security), never only hidden on screen. Every service role (agent, worker, feed) names its credential and its scope; a job that runs off the platform never holds the service key.
- mh1.1e9a Design the in-app feedback button per [the feedback loop](../uh/feedback-loop.md) FB1 to FB10 ([rule 43](../rules.md)), into `feedback.md`.
- mh1.1e10 Draft the fine print from the fields the app actually collects: terms of use, privacy policy, disclaimers the product needs, consent at sign-up, how a user exports or deletes their data. Every right the fine print offers names the mechanism that delivers it (a route, a setting, or the party who acts); a consent the strictest applicable law needs from each person is never stood in for by an employer's yes. The fine print lists the feedback screenshots and the builder's CRM as a processor. When the app or site stores anything beyond necessary cookies, add the cookie banner and policy from [the cookie consent template](../templates/cookie-consent.md).
- mh1.1e11 When regulated data is marked, the main session runs the `compliance` checker on the fields, roles and fine print (a spawned writer can't spawn it); log each finding and its fix.
- mh1.1e12 A build with no users writes one line: "no users", and why.

## Output
- `people-access.md` and `feedback.md` in the run folder: team, HR fields, onboarding, sign-in, feedback, payment, roles, role by
  route matrix, fine print drafts, compliance findings

## Exit
- `feedback.md` exists and passes the feedback loop's Exit lines that can be checked on paper
- sign-in offers Google and email with password (and Apple on an iOS app with Google), a one-time link only as a fallback, and the session length is written
- every role has a row and a cell for every surface in scope
- every service role names its credential and scope; none off the platform holds the service key
- the fine print names every processor and every field it receives
- every right in the fine print names its mechanism, and it's in the build's scope
- every HR field (when any) names who sees it and is marked masked, encrypted, logged
- onboarding runs from invite to first real action with no gap
- payment and trial are answered, or marked "free" or "no trial"
- the fine print lists the collected fields it was drafted from
- regulated data: the `compliance` pass is recorded with every finding closed or carried as a default
