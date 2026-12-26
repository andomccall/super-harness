#!/usr/bin/env node
// Checks the "quarter YYYY-QN" and "month YYYY-MM" tags in a Step cell (sh4/README.md): check-run.mjs and
// agent-scores.mjs both read each period as its own pass, through the one key check-run.mjs builds.
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { labelsOf, lastVerdicts, periodOf } from "./check-run.mjs";
const here = dirname(fileURLToPath(import.meta.url)), bad = [];
const same = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${what}\n  got  ${JSON.stringify(got)}\n  want ${JSON.stringify(want)}`); };
const run = (script) => { const r = spawnSync("node", [join(here, script), "--json", join(here, "fixtures", "run-periods.md")], { encoding: "utf8" }); return { status: r.status, out: JSON.parse(r.stdout) }; };

const check = run("check-run.mjs");
same("a failed quarter exits 1", check.status, 1);
same("each miss under its own period, the closed step clean", check.out.misses, [
  "2027-03-20 mh4.2, quarter 2027-Q1: `review` verdict is fail",
  "2027-03-20 mh4.2, quarter 2027-Q1: last verdict is fail (a fix with no re-check is not a pass)",
  "2027-04-03 mh1.5, month 2027-03: `critic` verdict is fail",
  "2027-06-21 The process, quarter 2027-Q2: `critic` ends on a fail with no pass after it (rule 38f)",
]);
same("two periods of one step aren't a retry", run("agent-scores.mjs").out.steps.map((s) => `${s.labels.join(" + ")}: ${s.result}`), [
  "sh1 mh4.2: passed",
  "sh1 mh4.2, quarter 2027-Q1: failed",
  "the process, quarter 2027-Q1: failed",
  "sh4 mh1.5, month 2027-03: failed",
  "sh4 mh1.5, month 2027-04: passed",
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
// An id in a list or a range keeps the harness before it; SH4's labels meant other steps before 2.33.0.
for (const [cell, date, want] of [
  ["SH3 mh1.1 to mh1.3", "2027-03-01", ["sh3 mh1.1", "sh3 mh1.2", "sh3 mh1.3"]],
  ["SH3 mh1.1, feeds mh1.2", "2027-03-01", ["sh3 mh1.1"]],
  ["SH4 mh1.4 Cadence", "2026-12-25", ["old sh4 mh1.4"]],
  ["SH4 mh2.4 Closing access", "2026-12-26", ["sh4 mh2.4"]],
]) same(`${cell}, ${date}`, labelsOf(cell, date, "sh1").labels, want);
for (const [cell, want] of [
  ["`critic` · r1 fail (work: a (b) pass c); `ledger` · r1 pass", [["critic", "fail"], ["ledger", "pass"]]],
  ["`critic` · r1 fail (work: x), r2 pass", [["critic", "pass"]]],
  ["`critic` · r1 pass; `ledger` · read it", [["critic", "pass"], ["ledger", ""]]],
  ["none, a script", []],
]) same(cell, [...lastVerdicts(cell)], want);
// A quarter's row done through another step joins that quarter's step, not the close's.
const via = join(mkdtempSync(join(tmpdir(), "periods-")), "run.md");
writeFileSync(via, `## Step log\n\n| Date | Step | Writer | Checker · verdict | Lesson |\n|---|---|---|---|---|\n${[["SH1 mh4.1 Sweep, quarter 2027-Q1", "`review` · r1 pass"], ["SH1 mh4.1 Sweep", "`review` · r1 pass"], ["Speed (via SH1 mh4.1), quarter 2027-Q1", "`critic` · r1 fail (work: x)"]].map(([s, v], i) => `| 2027-03-0${i + 1} | ${s} | \`build\` | ${v} | L-r1 (x) |`).join("\n")}\n`);
same("via, in its own quarter", JSON.parse(spawnSync("node", [join(here, "agent-scores.mjs"), "--json", via], { encoding: "utf8" }).stdout).steps.map((s) => s.result), ["failed", "passed"]);
for (const cell of ["The process, month 2027-13", "The log of month 2027-02-14", "The first quarter"]) same(cell, periodOf(cell), { rest: cell, period: "" });
console.log(bad.length ? bad.join("\n") : "ok");
process.exit(bad.length ? 1 : 0);
