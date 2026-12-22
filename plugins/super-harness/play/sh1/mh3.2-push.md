# SH1 mh3.2 Push (stage 2/4)

Serves: the short term line in `objective.md`. Puts the epic on GitHub with a Preview build the client and the checker
can drive, so the 90 day line is checked on a real URL, not a laptop.
Runs in: every mode with SH1. Entry: mh3.1 done, `review` signed off.
Agent: writer `build` · checker `review`
Skills: `work` (firms with a work queue; a run without one skips it and says so in the Step log)
STOP: the gates, if this step hits one ([gates](../gates.md))

## Input
- the branch, `run.md`, the client repo's remote and Vercel project

## Do
- mh3.2a1 Check `git remote -v` points at the repo the Vercel project watches.
- mh3.2a2 Push the branch at its first commit. An ordinary push; never a force push over an existing remote ref.
- mh3.2a3 Check `git ls-remote origin <branch>` matches local HEAD.
- mh3.2b1 Open one PR to main per branch, so a batch of features gets one Preview build ([rule 44](../rules.md)): what the epic does, the canvas screens it builds, the verbs it covers, `review`'s findings and fixes.
- mh3.2b2 A PR that touches a page: push the `[preview]` commit ([efficiency.md](../efficiency.md) ef6), wait for that Preview build to finish and record its URL in the PR and `run.md`. A PR that touches no page builds no Preview; `run.md` says so.
- mh3.2b3 A Preview that doesn't build: check the source (remote, ref, author) before the surface.
- mh3.2b4 Move the build's row on the Build Hub to Push.

## Output
- the PR URL and the Preview URL in `run.md`

## Exit
- the remote ref matches local HEAD
- the PR is open against main and its body lists screens, verbs and review findings
- the Preview URL answers (checked with `curl`, a 200), or `run.md` says the PR touches no page
- the Build Hub row shows the step
