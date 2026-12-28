---
name: verb-sweep
description: "List every action a user takes on every thing a build touches (documents, photos, jobs, people, checklist items) before scope locks, so nothing ships missing a verb. Use for \"verb sweep\", \"what can they do with it\", or when a feature ships without delete, camera, HEIC or export."
---

# The verb sweep

The step owns the lists, the output and the exit: `${CLAUDE_PLUGIN_ROOT}/play/sh1/mh1.2c-verb-sweep.md`.
Run its Do lines in order. Where this skill and the step differ, the step wins.

## How

1. Pull every thing a user touches from the run's `scope.md`, `interview.md` and the
   `replacement.md` Rebuild rows. A person is a thing.
2. Write `verbs.md` as the step's one table: a row per thing and verb, columns thing, verb,
   roles, empty, loading, broken, phone, in or out.
3. Fill the verbs from the step's list (mh1.2c2 to mh1.2c6), roles from `people-access.md`.
4. Every out verb goes on `scope.md`'s cut list by name.
5. At mh3.4, rerun against the live app: open each thing in the running app (Google Chrome via Claude in Chrome,
   signed in as the role) and mark each in verb as works or fails, with the date.

## Check before handing to the critic

```bash
grep -c "" verbs.md   # rows exist
grep -iE "\| *(upload|camera|library|heic|delete) *\|" verbs.md | wc -l   # file verbs present
```

## Where it runs
SH1 mh1.2c, and again at mh3.4 in the live app.
