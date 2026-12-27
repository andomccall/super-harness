---
name: crm-setup
description: "Put an outside client or prospect into the CRM on the phase bar, with consent and a nurture date, and make the run folder. Use for \"add them to the CRM\", \"set up [client]\", \"new prospect\", or when a phase changes (scope agreed, in delivery, live)."
---

# CRM setup

Step file: `${CLAUDE_PLUGIN_ROOT}/play/uh/uh0.1-crm.md`. The phases and their triggers live
there (§ The phase bar). Don't restate them.

## Which CRM
- **Default:** `crm.md` in the run folder (`docs/clients/<slug>/crm.md`), one table row per
  company. No app, no account, nothing to break.
- **Your own CRM (the hook):** if the project's `AGENTS.md` names one under `## CRM` (a
  connector, an API, a sheet), write the same fields there and keep `crm.md` as a one line
  pointer to the record. Never send or sync contacts to a new service without the owner's yes.

## Do
1. Search first: every run folder's `crm.md` (and the named CRM) for the name and the email
   domain. One record per company, ever.
2. Write the record: company, contact, source, vertical, owner, phase, next step, and consent
   (who, what, how, when). Template row:
   `| company | contact | src | vertical | owner | phase | next touch (date: what) | consent |`
3. Set the phase.
4. Set the next touch: a date and what it is. No date, no nurture.
5. Make `docs/clients/<slug>/run.md`: the company, the CRM record, the phase, mode blank (UH0.3),
   and the company mod (UH0.1g, UH0.1h in the step).
6. On every phase change later: move it the same day and add a dated line to `run.md`.

## Exit
- one record, phase set, owner set, next touch dated
- consent written, or "no outreach yet"
- `run.md` exists, links the record, and names the repo, hosting and database owners
- the company mod exists (UH0.1g)

Never send anything to the prospect from here. Outreach follows
`${CLAUDE_PLUGIN_ROOT}/play/sh2/outbound-compliance.md`.

## Where it runs
UH0.1, right after the UH0.0 profile when the work is for someone else, and when a phase changes.
