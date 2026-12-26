---
name: discovery
description: Run the client discovery phase before scoping a software build. Use whenever the operator says "/discovery", "new client build", "discovery for [client]", "scope a build", "owner intake", "watch how they work", "feature verdict", "watch before you build", or is about to quote a build for a business that already has a CRM or a way of doing things. Walks the owner brief, the data count, the audit-log and shadow-session asks, then parses real usage into a keep / cut-clutter / kill verdict and a branded client report.
---

# /discovery: watch before you build

The owner designs for the system they wish they ran; the daily user survives the one that
exists. Watch first, count the data, then hand the client one verdict on every feature.

This skill runs inside UH0 discovery and SH1 mh1.1. The steps are the authority; this file is
the order and the verdict device. Index: `${CLAUDE_PLUGIN_ROOT}/play/uh/uh0-discovery.md`.

**Only the operator** sends the access requests and obtains the export and shadow access. This skill
drafts the asks and parses the data. It never sends anything to a client.
Detail for every phase: `references/detail.md`. Read its section when you reach it.
Where its command says `<plugin>`, put `${CLAUDE_PLUGIN_ROOT}`.

## Before you start

UH0 is done: the client is in the run's CRM (`crm.md` in the run folder, or the team's own CRM; `uh/uh0.1-crm.md`), `objective.md` is agreed
(`uh/uh0.2-objective.md`). The run folder is `docs/clients/<slug>/`; raw files go in its
git-ignored `discovery/03-raw/`. The steps own the lists and exits; where they differ from this
skill, the step wins.

## The phases, and the step that owns each (paths under `${CLAUDE_PLUGIN_ROOT}/play/`)

| Phase | Step |
|---|---|
| 1 Brief, the interview, the user surfaces | uh/uh0.6-interview.md |
| 1a The data count, the stack map and costs | uh/uh0.5-intake.md |
| 2 Access asks: audit log export, shadow access (the operator sends) | uh/uh0.5-intake.md |
| 3 Ingest and 4 the verdict, over the replacement inventory | sh1/mh1.1f-replacement-migration.md |
| 5 The verdict report | sh1/mh1.1l-recommendation.md |
| 6 Scope and proposal | sh1/mh1.2-concept.md, sh1/mh1.3-proposal.md |

## The verdict

| Bucket | Meaning | Move |
|---|---|---|
| **Non-negotiable** | Work gets done through it. | Carry forward, protect. |
| **Shadow add** | Not bad, not additive. Clutter. | Cut, hide, or demote. |
| **Deductive** | Actively makes the company worse. | Remove or redesign. The win. |

When the build replaces a platform, Rebuild is the default for anything in use. Shadow add and
Deductive are recommendations only; a row is cut only when the owner cuts it by name. Write it
all to `discovery/engagement.json`, with recommendations outside the build.

## The report

```bash
python3 ${CLAUDE_PLUGIN_ROOT}/skills/discovery/build.py docs/clients/<slug>/discovery/engagement.json
```

Publish `<slug>-verdict.html` as an Artifact (icon `search`), private until the operator shares it.
The report carries no price; prices come only at the SH1 mh1.3 STOP. Close by naming the next step.

## House rules

- No em or en dashes. Contractions on. Write to the owner as "you". One benefit per line.
- Client facing: plain, concrete, no internal jargon.
- Client data stays in the run folder, never pasted into chat or artifacts.
- Build for the counted number, not the demo (`references/detail.md`, last section).
