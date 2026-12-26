#!/usr/bin/env node
// Checks agent-scores.mjs against made-up runs in fixtures/agent-scores: every phrase an old Checker
// cell can hold, which rows make one step, the rule 38(f) format, repeats, checker misses, minutes and
// the pick. The expected files are written by hand, never saved from the script. Also checks that
// check-run.mjs flags each rule 38(f) miss on a 2027 row and none on the same row dated 2026.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), F = join(here, "fixtures", "agent-scores");
const node = (script, ...args) => spawnSync("node", [join(here, script), ...args], { encoding: "utf8" });
const scores = (...args) => { const r = node("agent-scores.mjs", ...args, "--json"); try { return JSON.parse(r.stdout); } catch { return fails.push(`no JSON from ${args.join(" ")}: ${r.stderr}`), {}; } };
const fails = [], bad = (m) => fails.push(m);
const same = (what, got, want) => { const [g, w] = [got, want].map((x) => JSON.stringify(x)); if (g !== w) bad(`${what}: got ${g}, want ${w}`); };
const want = JSON.parse(readFileSync(join(F, "expected.json"), "utf8"));
const run = (n) => join(F, "runs", n);

// Every step of the three runs, both ways: none missing, none extra.
const all = scores(run("client-a/old-words"), run("client-b/keys"), run("client-b/new-format"));
for (const [name, steps] of Object.entries(want.steps)) {
  const mine = all.steps.filter((s) => s.run === name), seen = new Set();
  for (const [key, line] of Object.entries(steps)) {
    const [labels, at] = key.split(" @"), s = mine.find((x) => x.labels.join(", ") === labels && (!at || x.line === +at));
    if (!s) { bad(`${name}: no step ${key}`); continue; }
    seen.add(s);
    const checkers = Object.entries(s.checkers).map(([k, c]) => `${k} ${c.round1}${c.reasons.length ? ` (${c.reasons.join(", ")})` : ""}`).join(", ");
    same(`${name} ${key}`, `${s.writers.join(" + ")} | ${s.result} | ${checkers}${s.loggingOnly ? " | logging only" : ""}`.trimEnd(), line);
  }
  for (const s of mine) if (!seen.has(s)) bad(`${name}: a step that shouldn't be: line ${s.line} ${s.labels.join(", ")}`);
}
const repeat = (r) => `${r.id} ${r.run} ${r.date}: ${r.text}`;
same("repeats", all.repeats.filter((r) => !/new-format/.test(r.run)).map(repeat).sort(), want.repeats);
same("the last row's lessons", all.steps.find((s) => s.labels.includes("sh1 mh1.1i")).lessons, want.lastStepLessons);
for (const k of ["misses", "unknown"]) same(`checker ${k}`, all.checkers[k].map((m) => `${m.checker} ${m.source}`), want.misses[k]);
same("no step covers it", all.checkers.noStep.map((m) => m.source), want.misses.noStep);

const old = scores(run("client-a/old-words"), run("client-b/keys"), "--lessons", join(F, "lessons-other.md"));
same("repeats with a second table", old.repeats.map(repeat).sort(), want.repeatsWithOther);
same("ids with two meanings", old.notCounted.lessonsWithTwoMeanings.map((e) => `${e.id} ${e.run}`).sort(), want.twoMeanings);
if (old.checkers.list.some((c) => c.misses !== null)) bad("misses with no file in any run should be unknown, not a number");
same("handoffs with no reasons", old.handoffs.fails, 0);
const keys = scores(run("client-b/keys"));
same("minutes", Object.fromEntries([...keys.writers.map((w) => [w.agent, w.minutes.total]), ...keys.shared.map((s) => [s.agents.join(" + "), s.minutes.total])].sort()), Object.fromEntries(Object.entries(want.minutes).sort()));

// The printed report.
const now = new Date(), today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((x) => String(x).padStart(2, "0")).join("-");
const page = (r) => r.stdout.replaceAll(today, "<today>").replaceAll(`${F}/`, "");
const lines = (what, got, file) => { const w = readFileSync(join(F, file), "utf8").trimEnd().split("\n"), g = got.trimEnd().split("\n");
  for (let i = 0; i < Math.max(w.length, g.length); i++) if (w[i] !== g[i]) bad(`${what}, line ${i + 1}: got "${g[i]}", want "${w[i]}"`); };
const report = node("agent-scores.mjs", run("client-b/new-format"), run("client-a/no-log"), run("client-a/thin"), run("client-a/unreadable"), join(F, "branch-copy"));
same("exit code of a report", report.status, 0);
lines("the report", page(report), "expected.md");
const quarter = node("agent-scores.mjs", join(F, "quarters"), "--since", "2027-03-31");
lines("the quarter's pick", page(quarter).split("\n## Writers")[0], "expected-quarter.md");
const both = scores(join(F, "quarters"));
same("the pick over both quarters", [both.pick.call, both.pick.agents.map((a) => [a.who, a.passed, a.checked])], ["fix next", [["scout", 11, 24]]]);

// The pick, on logs made here: agent -> [passed, failed, failed only on logging] in each run.
const tmp = mkdtempSync(join(tmpdir(), "agent-scores-"));
const PICKS = [
  ["a clear gap", { scout: [[1, 3], [1, 3], [1, 3]], design: [[2, 2], [2, 2], [2, 2]] }, "fix next", ["scout"], []],
  ["within 10 points, most failed steps wins", { scout: [[1, 4], [1, 4], [1, 4]], design: [[2, 6], [2, 6], [2, 6]], build: [[4, 0], [4, 0], [4, 0]] }, "too close", ["design"], ["scout"]],
  ["the same failed count", { scout: [[1, 3], [1, 3], [1, 3]], design: [[1, 3], [1, 3], [1, 3]] }, "too close", ["design", "scout"], []],
  ["exactly 10 points is still close", { scout: [[2, 2], [2, 2], [1, 1]], design: [[2, 2], [2, 1], [2, 1]] }, "too close", ["scout"], ["design"]],
  ["10 steps in 2 runs", { scout: [[0, 5], [0, 5]], design: [[3, 1], [3, 1], [3, 1]] }, "fix next", ["design"], []],
  ["9 steps in 3 runs, nobody eligible", { scout: [[0, 3], [0, 3], [0, 3]] }, "too few", [], []],
  ["the main session is lowest", { "main session": [[0, 5], [0, 5], [0, 5]], scout: [[3, 1], [3, 1], [3, 1]] }, "fix next", ["scout"], []],
  ["logging only fails are left out", { scout: [[2, 0, 3], [2, 0, 3], [2, 0, 3]], design: [[3, 1], [3, 1], [3, 1]] }, "fix next", ["design"], []],
  ["no failed step", { scout: [[4, 0], [4, 0], [4, 0]] }, "nothing to fix", [], []],
];
const HEAD = "## Step log\n\n| Date | Step | Writer | Checker · verdict | Lesson |\n|---|---|---|---|---|\n";
PICKS.forEach(([what, agents, call, named, close], i) => {
  for (const [who, perRun] of Object.entries(agents)) perRun.forEach(([passed, failed, logging = 0], r) => {
    const dir = join(tmp, String(i), `run-${r}`), file = join(dir, "run.md");
    mkdirSync(dir, { recursive: true });
    let text; try { text = readFileSync(file, "utf8"); } catch { text = HEAD; }
    for (let k = 0; k < passed + failed + logging; k++) text += `| 2027-02-01 | ${who} part ${k} | ${who === "main session" ? who : `\`${who}\``} | \`critic\` · ${k < passed ? "r1 pass" : `r1 fail (${k < passed + failed ? "work: short" : "logging: no row"}), r2 pass`} | none |\n`;
    writeFileSync(file, text);
  });
  const { pick } = scores(join(tmp, String(i)));
  same(what, [pick?.call, pick?.agents.map((a) => a.who).sort(), pick?.close.map((a) => a.who)], [call, named, close]);
});

// Exit codes and bad input.
for (const [what, code, ...args] of [["nothing checked in the window", 1, F, "--since", "2030-01-01"], ["a path that isn't there", 2, join(F, "nope")], ["no path", 2],
  ["a bad date", 2, F, "--since", "2027-13-01"], ["an unknown option", 2, F, "--sinse", "2027-01-01"], ["a lessons file that isn't there", 2, F, "--lessons", join(F, "nope.md")]])
  same(`exit code, ${what}`, node("agent-scores.mjs", ...args).status, code);

// check-run.mjs, rule 38(f). [what, Checker cell, Lesson cell, the words a miss must hold, or none]
const FORM = [
  ["a clean row", "`critic` · r1 fail (work: too short), r2 pass", "L-r1 (say more)"],
  ["a logging fail needs no id", "`critic` · r1 fail (logging: no row), r2 pass", "none"],
  ["a reason holding pass, fail and a name", "`critic` · r1 fail (work: the `ledger` fail read as a pass), r2 pass", "L-r1 (x)"],
  ["a verdict with no round", "`critic` · pass", "none", "a verdict with no round number"],
  ["a second verdict with no round", "`critic` · r1 pass; `ledger` · pass", "none", "a verdict with no round number: \"`ledger` · pass\""],
  ["a fail with no reason", "`critic` · r1 fail, r2 pass", "none", "r1 fail has no reason"],
  ["a blank Lesson", "`critic` · r1 pass", "", "Lesson cell is blank"],
  ["a work fail with no id", "`critic` · r1 fail (work: too short), r2 pass", "none", "has no lesson id"],
  ["a handoff fail with no id", "`critic` · r1 fail (handoff from scout: no list), r2 pass", "none", "has no lesson id"],
];
const check = (date, checker, lesson) => {
  const file = join(tmp, "form.md");
  writeFileSync(file, `## Step log\n\n| Date | Start (-05:00) | End (-05:00) | Step | Writer | Skills called | Checker · verdict | Lesson | Output |\n|---|---|---|---|---|---|---|---|---|\n| ${date} | 09:00 | 09:30 | A made-up step | \`scout\` | none | ${checker} | ${lesson} | a.md |\n| ${date} | 09:30 | 10:00 | UH0.0 | \`scout\` | none | ${checker} | ${lesson} | a.md |\n`);
  return JSON.parse(node("check-run.mjs", "--json", file).stdout).misses;
};
for (const [what, checker, lesson, says] of FORM) {
  const now = check("2027-01-01", checker, lesson).filter((m) => m.includes("38f")), before = check("2026-12-31", checker, lesson).filter((m) => m.includes("38f"));
  same(`38f, ${what}, dated 2026`, before, []);
  if (!says) same(`38f, ${what}`, now, []);
  else if (now.length !== 2 || !now.every((m) => m.includes(says))) bad(`38f, ${what}: got ${JSON.stringify(now)}, want "${says}" on both rows`);
}
const open = check("2027-01-01", "`critic` · r1 pass, r2 fail (work: r1 said pass)", "L-r1 (x)");
if (!open.some((m) => m.includes("verdict is fail"))) bad(`an open r2 fail reads ok: ${JSON.stringify(open)}`);
const quiet = check("2027-01-01", "`critic` · r1 fail (work: a `ledger` fail), r2 pass (one fail noted)", "L-r1 (x)");
if (quiet.some((m) => /verdict/.test(m))) bad(`words in a reason changed the verdict: ${JSON.stringify(quiet)}`);

rmSync(tmp, { recursive: true });
console.log(fails.length ? fails.join("\n") : "ok");
process.exit(fails.length ? 1 : 0);
