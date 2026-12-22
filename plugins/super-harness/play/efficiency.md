# Efficiency: fewer PRs, fewer builds, fewer tokens

Every PR costs a round of work that has nothing to do with the feature: a Preview build, a
review pass, a check of the build, a status line, a merge. Every Preview build costs build
minutes, and an agent that watches or verifies it costs tokens. This chapter cuts both by
shipping in batches and building a Preview only when someone will look at it.

Serves: the build budget and the operator's hours, on every run with SH1 and on the firm's own
repos.

## Batch features onto one branch and one PR

[Rule 44](rules.md): several features handed over together go on one feature branch, one commit
per feature, and one PR into main at the end.

- ef1 Cut one branch for the batch ([sh1/mh3.1-branch.md](sh1/mh3.1-branch.md) mh3.1a3). Name
  it for the batch, not the first feature.
- ef2 One commit per feature, each with its own message, so a single feature can still be read,
  reverted or cherry picked on its own.
- ef3 `review` reads the whole batch once, before the PR ([sh1/mh3.2-push.md](sh1/mh3.2-push.md)).
- ef4 One PR at the end, its description listing each feature and its commit. One merge, one
  Production build.

## Build a Preview only when someone will look at it

By default Vercel builds every push to every branch. With a batch, that's a Preview per commit
that nobody opens. An ignored build step skips them.

- ef5 In each Vercel project on the repo, set the ignored build step to a script that builds
  `main` always, builds any other branch only when the commit message carries `[preview]`, and
  skips the rest (Vercel reads exit 0 as skip, 1 as build):

  ```bash
  #!/bin/bash
  # scripts/vercel-ignore.sh: build main; build a side branch only on a [preview] commit
  [ "$VERCEL_GIT_COMMIT_REF" = "main" ] && exit 1
  echo "$VERCEL_GIT_COMMIT_MESSAGE" | grep -q '\[preview\]' && exit 1
  exit 0
  ```

  ```json
  { "ignoreCommand": "bash scripts/vercel-ignore.sh" }
  ```

  In a repo with more than one app, keep each app's path check as well, so a push to one app
  doesn't build the others (the hygiene `runs` module checks for it).
- ef6 A PR that touches a page still gets its one Preview: when the batch is ready, push
  `git commit --allow-empty -m "[preview] build the batch"`. Rule 27's speed test and mh3.3's
  drive at 1280 and 375 run on that build. A PR that touches no page (scripts, docs, a
  migration file, the play itself) skips the Preview and merges on its checks and a local run.
- ef7 Don't watch a build you didn't ask for. An agent reads a Preview's state when it needs the
  URL (mh3.2b2), never on a loop.

## The trade-off

A batched PR is bigger, so each one takes longer to review, verify and merge, and one bad
feature holds the rest until it's fixed or pulled out of the batch. Against that, the fixed
cost of a PR is paid once per batch instead of once per feature. The operator measures
throughput as roughly doubled since batching and skipping Previews started.

## When not to batch

- An urgent fix (production down, data wrong, a security hole, a client blocked) ships alone on
  its own branch and PR, at once, and gets its own Preview if it touches a page.
- A change a client is waiting to see on a Preview today ships alone, or the batch gets its
  `[preview]` commit now.
- A database migration rides in the PR with the code that needs it ([rule 45](rules.md)). When
  other work is blocked on it, it ships alone first, with its code.
- Work from two sessions on one shared surface (schema, shared config, shared types) is one
  sequential task, not two features in one batch.

## Exit
- one branch and one PR per batch, one commit per feature
- every Vercel project on the repo has an ignored build step, and side branch pushes skip
- the PR's Preview, when it has one, was built from a `[preview]` commit and checked once
