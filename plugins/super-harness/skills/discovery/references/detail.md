# Discovery: the detail behind each phase

The steps are in `SKILL.md`. Read the section here when you reach that phase.

## Phase 1: the data count

Pull a sample export ourselves; the client rarely knows these numbers. (One past build was
designed on 7 test records and met 14,469 accounts, 90 GB of documents and 40,890
commission lines in one day; nearly everything that broke, broke on volume.)

- Record counts per entity (accounts, contacts, jobs, tasks, notes, leads, money lines),
  current totals and growth per month.
- Documents: file count, total size, largest file, how files attach to records.
- The busiest list screen per role, and how many rows it filters.
- The history to migrate: which years, which statuses, what's empty or unreachable.

## Phase 1b: the surfaces table

The first CRM ran lead nurture as one line process for everyone; the rep view surfaced
only in design on later builds. A later build had it from day one.

| Surface | Who | Default view |
|---|---|---|
| **Sales rep** | Reps, setters, closers | Simple. Their leads, the next action, where each deal stands (a pizza tracker, not a database). |
| **Operations, office** | Admin, schedulers, accounting | Expanded. Every record, every field, bulk edit, reports. |
| **Operations, field** | Techs, installers, crews | Mobile first. Today's jobs, the checklist, photos and sign off. |
| **Customer portal** | The client's customers | Status of their job, documents, pay, message. |
| **Vendor portal** | Subs, suppliers, partners | Their assigned work, POs, uploads, payment status. |

For each surface in scope: who (seats, device), the flow step by step from first touch to
done, the views (and what's hidden), and the hand-off to the next surface.

## Phase 2: export paths by system

- Salesforce: Setup > audit trail and report usage.
- HubSpot: account activity export.
- ServiceTitan: usage report.

Shadow access: one person per role, a normal day, live or recorded (Loom is fine). Frame
it as watching, not testing.

## Phase 4: recommendations

Outside the scoped build, add what clearly improves the experience (role based views,
building the workaround in, findable reports): the soft upsell. `engagement.json` shape
is at the top of `build.py`.

## Phase 4b: hidden costs to hunt

- **Seat and collaborator upgrades:** adding a person or integration can force a plan
  upgrade across the stack ($100 to $500/month per service). Ask what happens to each plan
  on a new seat, collaborator or private repo.
- **Usage tier jumps:** name each free tier's cap and the overage.
- **Per service minimums:** managed databases often floor at $50 to $100/month.
- **Metered APIs:** name the meter and a monthly cap.

## Phase 5: the pitch page

```bash
python3 ${CLAUDE_PLUGIN_ROOT}/skills/discovery/build.py --pitch <run-folder>/discovery/pitch.html
```

## Phase 6: pricing notes

The client facing proposal ships without pricing; it says pricing follows once specs and
scope are locked together. Work the price out internally in `BUILD_PLAN.md` from the
start. Size it to the client's cash, say when it's a friendship rate, and always name who
owns the code. Reference points: `references/pricing-examples.md`, and the operator's own
`~/.claude/pricing-examples.local.md` when that machine keeps one (real past prices, never in the plugin). Draft the cover email
with an approach `.md` for the client's own agent.

## Then build for that number, not for the demo

- **Test at production scale from day one.** Seed the verify database at the counted
  volume with realistic names and owner spread. A timing assertion next to every access
  rule and list read (target: a third of a second for a list).
- **Access rules never call a function per row.** Compute the caller's scope once per
  query and compare plain columns; children scope through their parent.
- **Size the database before the first import.** Match compute and disk bandwidth to the
  volume plus the import's write burst; name the tier and monthly cost as a money gate
  for the client; watch disk and CPU budget during any import.
- **Rehearse every import and migration** against a production shaped copy under
  production's statement timeout, and check query plans for full scans per batch.
- **Keep the build machine lean:** scratch databases dropped, merged worktrees removed,
  free disk checked before any long run.
