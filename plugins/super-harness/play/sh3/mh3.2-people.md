# SH3 mh3.2 People

Serves: both lines of `objective.md`. Short term: the seats the 90 day line needs are
paid right, filled and certified on time. Long term: the team the 12 month target needs is
hired, trained and refers the next hire, without a compliance miss.
Runs in: every mode with SH3, every month from the first MIC; payroll prep every pay period.
Entry: the triggers in [triggers.md](triggers.md); the governance table (SH3 mh2.1) for any hire.
Agent: writer `operator` · checkers `compliance` (job posts and recruiting pieces, offers, onboarding, exits, screening),
`ledger` (payroll), `critic` (seats, certification)
Skills: `small-business:payroll-prep`, `small-business:job-post-builder`,
`small-business:hiring-screener` (each unverified until SH3 mh1.0f)
STOP: none; gates: payroll runs, offers, exits, contracts, every access grant or removal

## Input
- `<run>/sh3/compensation.md` once set, the last register until then; `governance.md`
- the applicant tracker, the HR file list, by path; `sh2/lms.md` and `sh2/certifications.md` when SH2 runs
- the picked look ([UH0.7](../uh/uh0.7-design.md)) for training material and the weekly video

## Do
- SH3 mh3.2a Prep payroll every pay period against the comp plan, or the last register before
  SH3 mh2.3. Flag every difference to the owner. Payroll runs only on the owner's yes.
- SH3 mh3.2b Run hiring as the [talent funnel](talent-funnel.md): the seat from the governance
  table, the job post, each candidate summarized against the seat. A person ranks and rejects;
  automated screening is regulated in some places, so the screener summarizes only. Draft the
  offer.
- SH3 mh3.2c Onboard: the I-9 and the state's new hire report on their deadlines, access by role
  for the owner or their admin to grant, and Setup Code for anyone who'll run an agent
  ([setup code](../uh/setup-code.md)).
- SH3 mh3.2d Train and certify per role: an orientation, the role's SOPs (a workflow tracked by
  hand goes to the SOP library (sop2)), and the role's compliance rules, the material in the
  UH0.7 look. A sales role trains in the SH2 LMS and certifies at
  [SH2 mh3.3](../sh2/mh3.3-certification.md) (rule 32), which also re-certifies them when a
  script changes; every other role takes the go-live check in [talent-funnel.md](talent-funnel.md) tf5.
- SH3 mh3.2e Draft pay changes from the comp plan, for the payroll gate.
- SH3 mh3.2f Draft exits: final pay on the jurisdiction's deadline, and access removal from the [offboarding list](stack-security.md) ss4,
  system by system for the owner or their admin to do the same day.
- SH3 mh3.2g Make the employee referral ask after a hire's first win or at 90 days: who else
  they'd want to work with. Log it like the SH2 ask ledger.
- SH3 mh3.2h Midsize and up, when the scope lists it as an option ([sizes.md](sizes.md)): plan
  the weekly training video by week with the AI media pipeline
  ([../sh2/ai-media.md](../sh2/ai-media.md)) in the UH0.7 look: a script, slides, a voiceover, one
  template (intro, leaderboard, news, the training itself, outro). The slides are reused in the
  manager's training meeting.

## Output
- `<run>/sh3/months/YYYY-MM.md` § People: payroll prep per period, hires by funnel stage,
  onboarding dates, certifications passed, changes, exits, referral asks
- drafted offers, exits and pay changes in the run folder, each waiting on its gate

## Exit
- `ledger` rejects payroll prep that doesn't match the comp plan and the register, and any pay
  value in a file
- `compliance` rejects a job post or recruiting piece with no dated read or an open must change (rule 47)
- `compliance` rejects an offer, exit or final pay that misses the jurisdiction's rules, an
  onboarding with no I-9 or new hire report date, and screening that ranks or rejects on its own
- `critic` rejects a hire with no seat in the governance table, anyone on live leads without a
  passed certification, an exit with access removal not listed, and a weekly video in a scope
  that doesn't list it as an option
