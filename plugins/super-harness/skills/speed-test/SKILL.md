---
name: speed-test
description: "Measure a web app's speed against its speed budget, on the Vercel Preview or the live domain, with before and after numbers. Use for \"speed test\", \"how fast is it\", \"Lighthouse\", or before merging any PR that touches a page."
---

# Speed test

Budget: the run's frozen budget (SH1 mh2.4), else `${CLAUDE_PLUGIN_ROOT}/play/design-rules.md`
§ Speed budget. Read the numbers there; don't restate them.

## Do
1. Get the URL: the PR's Vercel Preview (from the Vercel bot comment) or the live domain.
2. Public pages: run Lighthouse mobile, 3 runs, median:
   ```bash
   npx -y lighthouse <url> --only-categories=performance --form-factor=mobile --output=json --output-path=./lh.json --quiet --chrome-flags="--headless"
   ```
   Read LCP, TBT (stands in for INP in a lab run), CLS and total bytes from the JSON.
3. Signed-in pages: measure in Google Chrome (Claude in Chrome) with the operator signed in (never enter a password):
   `performance.getEntriesByType('navigation')` and the LCP entry. If nobody's signed in, record
   it as a blocker with the one sign-in step.
4. API: time the routes the page calls (`curl -w '%{time_total}'`), 3 runs.
5. Record a row per page: before, after, budget, pass or fail.

## Output
In the PR body (mh3.3) or `sh1-post.md` § Speed (mh4.1): the table, with the date and URL.

## Exit
- every touched page has a row; a fail blocks the merge unless the PR body says why and what's next
- mh4.1: before and after numbers on the live domain

## Where it runs
The Vercel Preview before a merge (SH1 mh3.3), and the live domain for the mh4.1 speed sweep.
