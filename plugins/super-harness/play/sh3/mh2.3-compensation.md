# SH3 mh2.3 Compensation

Serves: both lines of `objective.md`. Short term: nobody's pay or incentive works
against the 90 day line. Long term: the people who move the 12 month line are paid for it, and
the ladder shows a hire where they can go from the first interview.
Runs in: every mode with SH3. Entry: the OMI bar opens for the third letter ([omi.md](omi.md),
omi5) and the governance table is confirmed (SH3 mh2.1f).
Agent: writer `operator` · checkers `ledger` (comp math), `compliance` (pay rules),
`critic` (the package)
Skills: `small-business:plan-payroll` (unverified until SH3 mh1.0f) · `omi-score` · `recap`
STOP: the client owner sets the compensation (mh2.3g)

The third letter in. With roles clear, every seat gets its full package, checked against what
the person actually does. Pay matches the role, so alignment starts with Governance.

## Input
- `<run>/sh3/governance.md`; `money-map.md`; payroll registers (A6) and contracts (A11) by path
- the jurisdictions in `compliance-map.md`

## Do
Values stay masked in every file: bands by label, never one person's pay ([data-handling.md](data-handling.md)).
- SH3 mh2.3a Give every seat a payscale band from its role, with a structure by level (for
  example: executives on salary plus bonus, sales managers on a base plus a revenue share,
  reps on a graduated scale). The owner's seat gets a draw rule.
- SH3 mh2.3b Write what each seat gets in benefits, and the cost per seat from the money map.
- SH3 mh2.3c Write each seat's bonus or commission plan: how it's earned and when it pays. A sales seat's plan is the one copy in SH2's [rep comp](../sh2/rep-comp.md) when SH2 runs: link it, never restate it. If
  the company runs a recognition ladder beside pay, write its shape: tiers, the achievements
  for each, a reward per tier that climbs, the rules on what counts, and a budget by the
  expected headcount at each tier. It's tracked in the CRM, never by hand, and `compliance`
  reviews it before launch (non-cash prizes to employees are generally taxable wages under
  US federal rules). Keep the firm's own version in its company mod.
- SH3 mh2.3d Write the promotion path: the company's own ladder, each level with its bar, or
  "none". Recruiting shows it from the first interview.
- SH3 mh2.3e Write each seat's equity grant, or "none".
- SH3 mh2.3f List each person's contract: current and signed, missing, or out of date.
- SH3 mh2.3g Put the package by seat together, with every person whose package should move up,
  down or sideways and why. When a role clarifies and the person doesn't fit it, the plan gives
  them 3 to 6 months, never a forced exit. Write the STOP packet and recap; it reaches the owner
  only on your send, and the owner sets the compensation. Nothing is communicated or run
  before that; any pay change runs through the payroll gate (SH3 mh3.2a).

## Checklist
Scored by [omi.md](omi.md); an item is met only when every seat has it. Also the done-when.
- P1 a payscale band (or the owner's draw rule) · P2 benefits · P3 a bonus or commission plan
- P4 a promotion path · P5 equity, or "none" · P6 a current signed contract

## Output
- `<run>/sh3/compensation.md`: bands, benefits, plans, the ladder, equity, contracts, the
  package by seat (masked), the score line
- `<run>/sh3/stop-mh2.3.md` and its recap

## Exit
- `ledger` rejects comp math that doesn't foot against the register and the money map, a
  recognition budget that doesn't tie to the expected count at each tier, any pay value in a
  file, and a score per [omi.md](omi.md)
- `compliance` rejects a change that conflicts with the jurisdiction (minimum wage, overtime
  status, a contractor paid like an employee, equity with no written grant), and a recognition
  ladder with no tax treatment
- `critic` rejects a forced exit in the plan, and a package communicated before the owner's yes
