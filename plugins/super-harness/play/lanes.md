# Lanes

Every call item gets a lane at intake, by the type of change, never by call order. Record it on
the item in the CRM (default: `crm.md` in the run folder).

- **Pilot push:** front end or cosmetic only. Copy, layout, or a button on data that already
  exists. No migration, no new permission, no integration, no automation, no new surface. After
  approval it runs SH1's short path: mh2.1a0 (the changed screens on a new version of the
  as-built canvas; one screen, look only, takes the small design pass mh2.1a0s instead), mh3.1 to mh3.4, then mh3.4c As built.
- **Full ring:** new function, backend plus front end. Anything with a migration, a new role or
  permission, an external system, an automation or job, money, or a new surface. It runs SH1
  mh1 to mh4, with mh2 design (and UH0.7's three boards when the new surface is a site or landing page).
  On a built app, mh2 starts from the as-built canvas (mh2.1a0) and ends with the as-built pass
  at mh3.4c.
- **A bug on delivered work** that needs no migration, permission or integration runs Pilot push's
  short path, whatever screen it's on.
- **Full ring as support:** a bug on delivered work, or a fix from the
  [quarter pass](sh4/README.md), that needs a migration, a permission or an integration runs Full
  ring with SH1 mh1.3 replaced by one line on its `requests.md` row
  ([FB8](uh/feedback-loop.md)) or its row in the quarter's file, "support": that line is its scope yes, and its design still gets the mh2.4 yes before code. SH1 mh1.4 doesn't run. It counts as a build for
  [rule 28](rules.md): its own mh4.4 closes before the client's next build starts. An urgent fix inside that window
  takes an `overrides.md` line ([sh1/mh4.4-upskill.md](sh1/mh4.4-upskill.md)).

When unsure: Full ring. A company's mod can send more to Full ring, never less.

Both lanes are SH1; neither skips it. Design comes before code and the as-built check comes after
live, in both ([rule 39](rules.md)). No change is too small: one small, look-only change on one
screen, in a run or a standalone `/4go`, takes the small design pass ([sh1/mh2.1-wireframes.md](sh1/mh2.1-wireframes.md) mh2.1a0s), never
straight to code. Anything bigger takes its lane. When the run's mode includes SH2, SH2 runs after SH1 for the
change, the same as for a first build.
