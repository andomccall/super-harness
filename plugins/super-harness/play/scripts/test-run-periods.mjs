#!/usr/bin/env node
// Checks the "quarter YYYY-QN" and "month YYYY-MM" tags in a Step cell (sh4/README.md): check-run.mjs and
// agent-scores.mjs both read each period as its own pass, through the one key check-run.mjs builds.
import { spawnSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { labelsOf, periodOf } from "./check-run.mjs";
const here = dirname(fileURLToPath(import.meta.url)), bad = [];
const same = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${what}\n  got  ${JSON.stringify(got)}\n  want ${JSON.stringify(want)}`); };
const run = (script) => { const r = spawnSync("node", [join(here, script), "--json", join(here, "fixtures", "run-periods.md")], { encoding: "utf8" }); return { status: r.status, out: JSON.parse(r.stdout) }; };

const check = run("check-run.mjs");
same("a failed quarter exits 1", check.status, 1);
same("each miss under its own period, the closed step clean", check.out.misses, [
  "2027-03-20 mh4.2, quarter 2027-Q1: `review` verdict is fail",
  "2027-03-20 mh4.2, quarter 2027-Q1: last verdict is fail (a fix with no re-check is not a pass)",
  "2027-04-03 mh4.3, month 2027-03: `critic` verdict is fail",
  "2027-06-21 The process, quarter 2027-Q2: `critic` ends on a fail with no pass after it (rule 38f)",
]);
same("two periods of one step aren't a retry", run("agent-scores.mjs").out.steps.map((s) => `${s.labels.join(" + ")}: ${s.result}`), [
  "sh1 mh4.2: passed",
  "sh1 mh4.2, quarter 2027-Q1: failed",
  "the process, quarter 2027-Q1: failed",
  "sh4 mh4.3, month 2027-03: failed",
  "sh4 mh4.3, month 2027-04: passed",
  "sh1 mh4.2, quarter 2027-Q2: passed",
  "the process, quarter 2027-Q2: failed",
  "the process, quarter 2027-Q3: passed",
]);
// Wherever the tag sits in the cell, the key is the same. "Q1" is never read as a build row's item.
for (const [cell, want] of [
  ["SH1 mh4.4 Upskill, quarter 2027-Q1, STOP: yes", ["sh1 mh4.4, quarter 2027-Q1"]],
  ["SH1 mh4.4 Upskill STOP: yes, Quarter 2027-q1", ["sh1 mh4.4, quarter 2027-Q1"]],
  ["Quarter 2027-Q1: the process", ["the process, quarter 2027-Q1"]],
  ["The process (quarter 2027-Q1)", ["the process, quarter 2027-Q1"]],
  ["The process (a re-read, quarter 2027-Q1)", ["the process, quarter 2027-Q1"]],
  ["TU1 to TU3 The true-up, month 2027-02", ["tu1, month 2027-02", "tu2, month 2027-02", "tu3, month 2027-02"]],
  ["SH1 mh3.3 Merge E2, quarter 2027-Q1", ["sh1 mh3.3 e2, quarter 2027-Q1"]],
  ["SH1 mh3.3 Merge E2", ["sh1 mh3.3 e2"]],
]) same(cell, labelsOf(cell, "2027-03-01", "sh1").labels, want);
for (const cell of ["The process, month 2027-13", "The log of month 2027-02-14", "The first quarter"]) same(cell, periodOf(cell), { rest: cell, period: "" });
console.log(bad.length ? bad.join("\n") : "ok");
process.exit(bad.length ? 1 : 0);
