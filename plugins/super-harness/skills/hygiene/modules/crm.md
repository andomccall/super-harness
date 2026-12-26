# Module: crm

Two checks on the client's CRM: features nobody uses (the cut list), and client asks
(calls, emails, clips) that went to production without being reconciled with the
CRM's own records. Read only on production: SQL reads through the database MCP or the
CLI, never a write. Status changes go to the intake ledger on the operator's yes.

## A. Unused features (cut list)

1. **List the features.** Every route under `app/` (and each `apps/*`), grouped by nav
   item, plus each cron job and integration.
2. **Count use over the last 30 days, per feature, real users only** (drop the lead and
   Claude's own logins):
   - Page views: Vercel Web Analytics or runtime logs by route. If neither is readable,
     that's the first finding: page views are decision critical, so instrument them
     (a route-hit counter or Web Analytics) before any cut.
   - Writes: `audit_log` grouped by table and actor role.
   - Saved views, feedback filed against the page, rows created in the feature's tables.
3. **Classify:** used weekly / used under 5 times / never. A "never" that's in the
   agreed scope is not a cut: it's a training or adoption gap, say so. Out of scope and
   never used: recommend the cut. Each line: feature, views, writes, scope line, call.

## B. Client asks not reconciled

This is the light 14 day check. Everything ever asked for, against the live app, is `/trueup`; when
its `trueup.md` exists, start from its open rows and don't search them again.

Sources, newest first, since the last hygiene log (or 14 days):

- Mailbox: client emails and Zoom clip mails (`outlook_email_search`).
- Call notes and recordings (Zoom connector, `docs/meetings/`).
- The in-app feedback table (`select id, created_at, status from feedback`).
- The client repo's intake ledger (one INT row per ask) and build queue
  (`.claude/build-queue/`), where it keeps them, read from `origin/main`. A repo without one:
  say so, and check the other sources against the CRM's own records only.

For each ask, find its trail: email or call, then an INT row, then a build-queue file,
then a PR, then merged and deployed, then the INT status and the feedback row closed.
Flag every broken link:

| Break | Meaning | Move to |
|---|---|---|
| Email or clip with an ask, no INT row (search by internetMessageId) | Never logged | Priority: log it as an INT row |
| Feedback row open, no INT row | Never triaged | Priority |
| INT `accepted`, its PR merged and deployed, status not `built` | Shipped, ledger stale | Archive: set `built`, name the PR |
| INT `new` or `queued` over 7 days | Stalled | Priority, or archive with a reason |
| Build-queue file in `todo`/`blocked` over 7 days | Stalled build | Priority, name who it waits on |
| Build-queue file in `done`, INT not `built` | Ledger stale | Archive |
| INT `built`, requester never got the reply | Loop not closed | Priority: draft the reply |

## C. Report

Two tables: the cut list (feature, 30-day use, call) and the reconciliation list (INT
or source, break, move to Priority or Archive). Apply the ledger moves on the operator's yes, in one
commit, as the repo's owner identity. Draft replies in the operator's mailbox, never send.
