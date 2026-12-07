# SH1 mh3.4 Deploy (stage 4/4)

Serves: the short term line in `objective.md`. Puts the epic live on the client's domain and proves it matches what
they signed off, so the 90 day line is measured on the real thing.
Runs in: every mode with SH1. Entry: mh3.3 done, the Production build started.
Agent: writer `build` · checker `review`
Skills: `work` (firms with a work queue; a run without one skips it and says so in the Step log; its Build step 5) · `speed-test` · `verb-sweep` (the live recheck)
STOP: the gates, if this step hits one ([gates](../gates.md)); buying the domain is the builder's money

## Input
- the Production build, the project's Vercel config (the domain), `design.md`, `verbs.md`,
  `people-access.md` (matrix)

## Do
- mh3.4a1 Read the domain from the project's Vercel config, never from memory.
- mh3.4a2 Confirm the Production build is live: `/api/version` (or the deployed commit) matches `git ls-remote origin main`.
- mh3.4a3 Run every step before this on the host's default production URL. The domain gates only this step; attach it whenever it's bought.
- mh3.4a4 Drive the live app at 1280 and 375 the way its real users will, signed in as each role.
- mh3.4a5 Re-run `verb-sweep` in the live app; every in scope verb works, or it's a scope bug logged and fixed.
- mh3.4a6 Re-measure readability on the live pages with the mh2.3 tools.
- mh3.4a7 Send one feedback request from the live app and watch it land in the builder's CRM, then mark it Viewed and reply; confirm both show in the app, and in its chat thread when the app has chat ([feedback loop](../uh/feedback-loop.md) FB4b).
- mh3.4a8 In a fresh browser, confirm no optional tracker fires before a cookie choice and Reject all keeps them off ([cookie consent](../templates/cookie-consent.md)).
- mh3.4a9 Check every screen in `design.md` against WCAG 2.2 AA beyond contrast: every control reachable and usable by keyboard, a visible focus, labels a screen reader reads, alt text on images.
- mh3.4a10 Put an uptime monitor and error tracking on the live app, each alerting a named owner. The a9 and a10 results go in `live-vs-design.md`.
- mh3.4b1 Run `speed-test` on the live domain for the main pages.
- mh3.4b2 Write doc 3, `live-vs-design.md`: each live screen beside its canvas version screen (frozen, or the mh2.1a0 one), the drift, the speed numbers from the live domain.
- mh3.4b3 Write doc 3 before the as-built pass, mh3.4c. No doc 3, no as-built pass.
- mh3.4b4 Record the live date in `run.md` (the queue's `live` mark waits for mh3.4c7), move `run.md` and the Build Hub to mh3.4, and note the date: the two week mh4.4 clock starts ([rule 28](../rules.md)).
- mh3.4b5 Anything wrong after the merge: revert first, diagnose after.

## Output
- `live-vs-design.md` in the run folder (doc 3 of 3), linked from the Build Hub Designs tab;
  the live date in `run.md`

## Exit
- no optional tracker fires before a cookie choice, and Reject all keeps them off (mh3.4a8)
- every screen in `design.md` passes the keyboard, focus, label and alt text checks (mh3.4a9)
- an uptime monitor and error tracking alert a named owner (mh3.4a10)
- a test feedback request landed on the client's record and its Viewed status and reply showed in the app, and in its chat thread when the app has chat (mh3.4a7, FB4b)
- the live commit matches `origin/main`, checked, not assumed
- the domain came from the Vercel config
- every in scope verb passes in the live app, or has a logged fix
- `live-vs-design.md` exists, dated before the item's live mark, with speed numbers from the live domain
- the live date is in `run.md`

Next: [mh3.4c As built](mh3.4c-as-built.md), both lanes, before the item closes.
